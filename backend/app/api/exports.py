from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy.orm import Session
from app.core.database import get_db
from app.core.security import get_current_user
from app.models.models import User, Document, Clause, Finding, Obligation

router = APIRouter(prefix="/exports", tags=["Exports"])

@router.get("/documents/{document_id}/report")
def export_document_report(document_id: int, current_user: User = Depends(get_current_user), db: Session = Depends(get_db)):
    doc = db.query(Document).filter(Document.id == document_id, Document.user_id == current_user.id).first()
    if not doc:
        raise HTTPException(status_code=404, detail="Document not found")

    clauses = db.query(Clause).filter(Clause.document_id == doc.id).all()
    findings = db.query(Finding).filter(Finding.document_id == doc.id).all()
    obligations = db.query(Obligation).filter(Obligation.document_id == doc.id).all()

    report_lines = []
    report_lines.append(f"# LEGALMIND AI DOCUMENT ANALYSIS REPORT")
    report_lines.append(f"Document Name: {doc.filename}")
    report_lines.append(f"Document Type: {doc.document_type}")
    report_lines.append(f"Jurisdiction: {doc.jurisdiction}")
    report_lines.append(f"Date Analyzed: {doc.created_at.strftime('%Y-%m-%d %H:%M UTC')}")
    report_lines.append(f"\n" + "="*50 + "\n")
    report_lines.append(f"## 1. DOCUMENT OVERVIEW")
    ov = doc.overview_json or {}
    report_lines.append(f"Parties: {', '.join(ov.get('parties', []))}")
    report_lines.append(f"Effective Date: {ov.get('effective_date', 'N/A')}")
    report_lines.append(f"Financial Summary: {ov.get('financial_summary', 'N/A')}")
    report_lines.append(f"Termination Summary: {ov.get('termination_summary', 'N/A')}")
    report_lines.append(f"\n" + "="*50 + "\n")
    report_lines.append(f"## 2. FLAGGED RISKS & CONCERNS ({len(findings)})")
    for f in findings:
        report_lines.append(f"- [{f.impact_level.upper()}] {f.finding_title} (Page {f.page_number})")
        report_lines.append(f"  Explanation: {f.explanation}")
        report_lines.append(f"  Excerpt: \"{f.supporting_excerpt}\"")
        report_lines.append(f"  Next Step: {f.suggested_next_step}")
        report_lines.append("")
    report_lines.append(f"\n" + "="*50 + "\n")
    report_lines.append(f"## 3. KEY CLAUSES ({len(clauses)})")
    for c in clauses:
        report_lines.append(f"### {c.clause_identifier} (Page {c.page_number})")
        report_lines.append(f"Plain English: {c.plain_language}")
        report_lines.append(f"Implications: {c.practical_implications}")
        report_lines.append("")

    content = "\n".join(report_lines)
    return Response(content=content, media_type="text/markdown", headers={
        "Content-Disposition": f"attachment; filename={doc.filename}_LegalMind_Report.md"
    })
