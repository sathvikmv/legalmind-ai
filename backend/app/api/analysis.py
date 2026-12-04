from typing import List, Dict, Any
from fastapi import APIRouter, Depends, HTTPException
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.security import get_current_user
from app.models.models import User, Document, Clause, Finding, Obligation
from app.schemas.schemas import ClauseSchema, FindingSchema, ObligationSchema, DocumentAnalysisResponse

router = APIRouter(prefix="/documents", tags=["Analysis"])

@router.get("/{document_id}/analysis", response_model=DocumentAnalysisResponse)
def get_document_analysis(document_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    doc = db.query(Document).filter(Document.id == document_id, Document.user_id == current_user.id, Document.deleted_at == None).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")
    
    clauses = db.query(Clause).filter(Clause.document_id == doc.id).all()
    findings = db.query(Finding).filter(Finding.document_id == doc.id).all()
    obligations = db.query(Obligation).filter(Obligation.document_id == doc.id).all()

    overview = doc.overview_json or {
        "document_type": doc.document_type,
        "parties": ["Extracted Party A", "Extracted Party B"],
        "effective_date": "January 15, 2026",
        "expiration_date": None,
        "governing_law": "Laws of India",
        "financial_summary": "Base compensation and potential bonus terms.",
        "key_obligations": [ob.description for ob in obligations[:4]],
        "termination_summary": "Notice period and termination terms.",
        "missing_provisions": ["Clear severance guidelines"]
    }

    return {
        "document_id": doc.id,
        "overview": overview,
        "clauses": clauses,
        "findings": findings,
        "obligations": obligations
    }

@router.get("/{document_id}/clauses", response_model=List[ClauseSchema])
def get_document_clauses(document_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    doc = db.query(Document).filter(Document.id == document_id, Document.user_id == current_user.id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")
    return db.query(Clause).filter(Clause.document_id == doc.id).all()

@router.get("/{document_id}/findings", response_model=List[FindingSchema])
def get_document_findings(document_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    doc = db.query(Document).filter(Document.id == document_id, Document.user_id == current_user.id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")
    return db.query(Finding).filter(Finding.document_id == doc.id).all()

@router.get("/{document_id}/obligations", response_model=List[ObligationSchema])
def get_document_obligations(document_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    doc = db.query(Document).filter(Document.id == document_id, Document.user_id == current_user.id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")
    return db.query(Obligation).filter(Obligation.document_id == doc.id).all()

@router.patch("/obligations/{obligation_id}")
def update_obligation_status(obligation_id: int, status_update: Dict[str, str], current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    ob = db.query(Obligation).filter(Obligation.id == obligation_id).first()
    if not ob:
        raise HTTPException(status_code=404, detail="Obligation not found")
    ob.status = status_update.get("status", ob.status)
    db.commit()
    return {"message": "Obligation updated successfully", "status": ob.status}
