from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.security import get_current_user
from app.models.models import User, Document, DocumentChunk, Comparison, ConsultationBrief
from app.schemas.schemas import (
    ChatRequest, ChatResponse,
    ScenarioRequest, ScenarioResponse,
    ComparisonRequest, ComparisonResponse,
    BriefRequest, ConsultationBriefResponse
)
from app.services.gemini_service import gemini_service

router = APIRouter(prefix="/documents", tags=["AI Intelligence"])

@router.post("/{document_id}/chat", response_model=ChatResponse)
def document_chat(
    document_id: int,
    request: ChatRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    doc = db.query(Document).filter(Document.id == document_id, Document.user_id == current_user.id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")

    chunks = db.query(DocumentChunk).filter(DocumentChunk.document_id == doc.id).all()
    context_passages = [
        {
            "page_number": c.page_number,
            "clause_identifier": c.clause_identifier or "Clause",
            "chunk_text": c.chunk_text
        }
        for c in chunks
    ]

    res = gemini_service.generate_rag_answer(
        question=request.question,
        context_passages=context_passages,
        doc_name=doc.filename
    )
    return res

@router.post("/{document_id}/scenarios", response_model=ScenarioResponse)
def scenario_explorer(
    document_id: int,
    request: ScenarioRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    doc = db.query(Document).filter(Document.id == document_id, Document.user_id == current_user.id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")

    chunks = db.query(DocumentChunk).filter(DocumentChunk.document_id == doc.id).all()
    doc_text = "\n\n".join([c.chunk_text for c in chunks])

    res = gemini_service.explore_scenario(document_text=doc_text, question=request.hypothetical_situation)
    return res

@router.post("/compare", response_model=ComparisonResponse)
def compare_documents(
    request: ComparisonRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    doc_a = db.query(Document).filter(Document.id == request.document_a_id, Document.user_id == current_user.id).first()
    doc_b = db.query(Document).filter(Document.id == request.document_b_id, Document.user_id == current_user.id).first()

    if not doc_a or not doc_b:
        raise HTTPException(status_code=404, detail="One or both comparison documents were not found")

    chunks_a = db.query(DocumentChunk).filter(DocumentChunk.document_id == doc_a.id).all()
    chunks_b = db.query(DocumentChunk).filter(DocumentChunk.document_id == doc_b.id).all()

    text_a = "\n\n".join([c.chunk_text for c in chunks_a])
    text_b = "\n\n".join([c.chunk_text for c in chunks_b])

    result_json = gemini_service.compare_documents(doc_a_text=text_a, doc_b_text=text_b)

    comp = Comparison(
        user_id=current_user.id,
        document_a_id=doc_a.id,
        document_b_id=doc_b.id,
        results_json=result_json
    )
    db.add(comp)
    db.commit()
    db.refresh(comp)

    return {
        "id": comp.id,
        "document_a_name": doc_a.filename,
        "document_b_name": doc_b.filename,
        "summary": result_json.get("summary", "Document comparison completed."),
        "diffs": result_json.get("diffs", [])
    }

@router.post("/{document_id}/consultation-brief", response_model=ConsultationBriefResponse)
def generate_consultation_brief(
    document_id: int,
    request: BriefRequest,
    current_user: User = Depends(get_current_user),
    db: Session = Depends(get_db)
):
    doc = db.query(Document).filter(Document.id == document_id, Document.user_id == current_user.id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")

    chunks = db.query(DocumentChunk).filter(DocumentChunk.document_id == doc.id).all()
    doc_text = "\n\n".join([c.chunk_text for c in chunks])

    brief_json = gemini_service.generate_consultation_brief(
        document_text=doc_text,
        doc_name=doc.filename,
        user_facts=request.additional_user_facts
    )

    cb = ConsultationBrief(
        user_id=current_user.id,
        document_id=doc.id,
        brief_json=brief_json
    )
    db.add(cb)
    db.commit()

    return brief_json
