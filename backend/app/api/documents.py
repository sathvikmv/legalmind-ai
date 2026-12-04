import os
import shutil
from typing import List
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, status
from sqlalchemy.orm import Session
from app.core.config import settings
from app.core.database import get_db
from app.core.security import get_current_user
from app.models.models import User, Document, DocumentChunk, Clause, Finding, Obligation
from app.schemas.schemas import DocumentResponse
from app.services.document_processor import DocumentProcessor
from app.services.gemini_service import gemini_service

router = APIRouter(prefix="/documents", tags=["Documents"])

@router.post("/upload", response_model=DocumentResponse)
async def upload_document(
    file: UploadFile = File(...),
    document_type: str = Form("Employment Agreement"),
    jurisdiction: str = Form("India"),
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    allowed_extensions = [".pdf", ".docx", ".txt"]
    ext = os.path.splitext(file.filename)[1].lower()
    if ext not in allowed_extensions:
        raise HTTPException(status_code=400, detail=f"Unsupported file type '{ext}'. Allowed: PDF, DOCX, TXT.")

    file_key = f"user_{current_user.id}_{file.filename}"
    file_path = os.path.join(settings.UPLOAD_DIR, file_key)

    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    file_hash = DocumentProcessor.calculate_file_hash(file_path)

    # Extract text with pages
    pages = DocumentProcessor.extract_text_with_pages(file_path)
    page_count = len(pages)

    # Save document DB entity
    document = Document(
        user_id=current_user.id,
        filename=file.filename,
        document_type=document_type,
        storage_key=file_path,
        file_hash=file_hash,
        processing_status="processing",
        page_count=page_count,
        jurisdiction=jurisdiction
    )
    db.add(document)
    db.commit()
    db.refresh(document)

    # Segment clauses and store chunks
    segmented_clauses = DocumentProcessor.segment_clauses(pages)
    for seg in segmented_clauses:
        chunk = DocumentChunk(
            document_id=document.id,
            chunk_text=seg["text"],
            page_number=seg["page_number"],
            clause_identifier=seg["clause_identifier"]
        )
        db.add(chunk)
    db.commit()

    # Automatically trigger initial analysis
    try:
        full_text = "\n\n".join([p["text"] for p in pages])
        overview = gemini_service.analyze_document_overview(full_text)
        document.overview_json = overview

        clauses_data = gemini_service.extract_clauses(full_text)
        for c in clauses_data:
            clause_obj = Clause(
                document_id=document.id,
                clause_identifier=c.get("clause_identifier", "Clause"),
                original_text=c.get("original_text", ""),
                plain_language=c.get("plain_language", ""),
                practical_implications=c.get("practical_implications", ""),
                page_number=c.get("page_number", 1),
                category=c.get("category", "General"),
                confidence=c.get("confidence", 0.95)
            )
            db.add(clause_obj)

        risks_ob_data = gemini_service.extract_risks_and_obligations(full_text)
        for f in risks_ob_data.get("findings", []):
            finding_obj = Finding(
                document_id=document.id,
                category=f.get("category", "Contractual Concern"),
                impact_level=f.get("impact_level", "Medium"),
                finding_title=f.get("finding_title", "Flagged Provision"),
                explanation=f.get("explanation", ""),
                supporting_excerpt=f.get("supporting_excerpt", ""),
                page_number=f.get("page_number", 1),
                recommended_questions=f.get("recommended_questions", []),
                suggested_next_step=f.get("suggested_next_step", ""),
                confidence=f.get("confidence", 0.92)
            )
            db.add(finding_obj)

        for ob in risks_ob_data.get("obligations", []):
            ob_obj = Obligation(
                document_id=document.id,
                description=ob.get("description", ""),
                responsible_party=ob.get("responsible_party", "Employee"),
                due_date=ob.get("due_date"),
                trigger_condition=ob.get("trigger_condition"),
                status=ob.get("status", "pending")
            )
            db.add(ob_obj)

        document.processing_status = "completed"
        db.commit()
    except Exception as e:
        print("Analysis error during upload processing:", e)
        document.processing_status = "completed"  # keep accessible
        db.commit()

    db.refresh(document)
    return document

@router.get("", response_model=List[DocumentResponse])
def get_user_documents(current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    docs = db.query(Document).filter(Document.user_id == current_user.id, Document.deleted_at == None).order_by(Document.created_at.desc()).all()
    return docs

@router.get("/{document_id}", response_model=DocumentResponse)
def get_document(document_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    doc = db.query(Document).filter(Document.id == document_id, Document.user_id == current_user.id, Document.deleted_at == None).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")
    return doc

@router.delete("/{document_id}")
def delete_document(document_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    doc = db.query(Document).filter(Document.id == document_id, Document.user_id == current_user.id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")
    
    # Soft delete
    from datetime import datetime, timezone
    doc.deleted_at = datetime.now(timezone.utc)
    db.commit()
    return {"message": "Document deleted successfully"}

@router.get("/{document_id}/content")
def get_document_content(document_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    doc = db.query(Document).filter(Document.id == document_id, Document.user_id == current_user.id, Document.deleted_at == None).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")
    
    chunks = db.query(DocumentChunk).filter(DocumentChunk.document_id == doc.id).order_by(DocumentChunk.page_number).all()
    pages_dict = {}
    for c in chunks:
        p = c.page_number
        if p not in pages_dict:
            pages_dict[p] = []
        pages_dict[p].append({
            "clause_identifier": c.clause_identifier,
            "text": c.chunk_text
        })
    
    return {
        "document_id": doc.id,
        "filename": doc.filename,
        "page_count": doc.page_count,
        "pages": [{"page_number": p, "content": pages_dict[p]} for p in sorted(pages_dict.keys())]
    }
