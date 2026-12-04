import os
from contextlib import asynccontextmanager
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from app.core.config import settings
from app.core.database import engine, Base, SessionLocal
from app.api import auth, documents, analysis, ai, exports
from app.models.models import User, Document, DocumentChunk, Clause, Finding, Obligation
from app.core.security import hash_password
from app.services.gemini_service import gemini_service

# Create database tables
Base.metadata.create_all(bind=engine)

def seed_demo_data():
    """Seed sample demonstration documents so judge demo mode works immediately."""
    db = SessionLocal()
    try:
        demo_user = db.query(User).filter(User.email == "demo@legalmind.ai").first()
        if not demo_user:
            demo_user = User(
                email="demo@legalmind.ai",
                full_name="Judge Demo User",
                password_hash=hash_password("demo123")
            )
            db.add(demo_user)
            db.commit()
            db.refresh(demo_user)

        # Check if sample document exists
        sample_doc = db.query(Document).filter(Document.user_id == demo_user.id, Document.filename == "employment_agreement.pdf").first()
        if not sample_doc:
            sample_doc = Document(
                user_id=demo_user.id,
                filename="employment_agreement.pdf",
                document_type="Employment Agreement",
                storage_key="sample_data/employment_agreement.txt",
                processing_status="completed",
                page_count=2,
                jurisdiction="India",
                overview_json={
                    "document_type": "Employment Agreement",
                    "parties": ["Nexus Tech Solutions Private Limited", "Alex Vance"],
                    "effective_date": "January 15, 2026",
                    "expiration_date": None,
                    "governing_law": "Laws of India (Arbitration in New Delhi)",
                    "financial_summary": "Gross Salary: ₹24,000,000 per annum (₹24 Lakhs p.a.). Joining Bonus: ₹300,000 (Subject to 12-month clawback).",
                    "key_obligations": [
                        "Perform duties as Senior Software Engineer",
                        "Maintain 100% confidentiality on Company source code & trade secrets",
                        "Assign all inventions created during employment to Company",
                        "Comply with 90 days notice period post confirmation"
                    ],
                    "termination_summary": "15 days notice during 6-month probation. 90 days notice post confirmation. Immediate termination for Cause.",
                    "missing_provisions": [
                        "No clear severance formula for termination without cause",
                        "No explicit remote work or IP carve-out for pre-existing projects"
                    ]
                }
            )
            db.add(sample_doc)
            db.commit()
            db.refresh(sample_doc)

            # Sample Chunks
            sample_chunks = [
                ("SECTION 1. POSITION AND DUTIES\n1.1 Title and Responsibilities. The Employee is appointed as Senior Software Engineer. The Employee shall perform all duties reasonably assigned by the Engineering Director.", 1, "SECTION 1.1 Position and Duties"),
                ("SECTION 2. COMPENSATION AND BENEFITS\n2.1 Base Salary. The Company shall pay the Employee a total gross salary of ₹24,000,000 per annum.\n2.2 Joining Bonus. ₹300,000.\n2.3 Clawback Obligation. If Employee terminates within 12 months, refund 100% of joining bonus.", 1, "SECTION 2. Compensation & Clawback"),
                ("SECTION 3. TERM AND TERMINATION\n3.1 Probation Period. 6 months.\n3.2 Notice Period Post-Confirmation. 90 days prior written notice or base salary in lieu thereof.", 1, "SECTION 3. Term & Notice Period"),
                ("SECTION 4. CONFIDENTIALITY AND INTELLECTUAL PROPERTY\n4.1 Proprietary Information. Absolute confidentiality.\n4.2 Assignment of Inventions. Innovations created (whether office hours or personal equipment) are Work For Hire.", 2, "SECTION 4. Intellectual Property"),
                ("SECTION 5. RESTRICTIVE COVENANTS\n5.1 Non-Compete Provision. 12 months post-employment non-compete in India.\nSECTION 6. GOVERNING LAW AND DISPUTE RESOLUTION\nLaws of India. New Delhi Arbitration.", 2, "SECTION 5 & 6. Restrictive & Jurisdiction")
            ]
            for text, pg, ident in sample_chunks:
                db.add(DocumentChunk(document_id=sample_doc.id, chunk_text=text, page_number=pg, clause_identifier=ident))

            # Sample Clauses
            for c in gemini_service.extract_clauses(""):
                db.add(Clause(
                    document_id=sample_doc.id,
                    clause_identifier=c["clause_identifier"],
                    original_text=c["original_text"],
                    plain_language=c["plain_language"],
                    practical_implications=c["practical_implications"],
                    page_number=c["page_number"],
                    category=c["category"],
                    confidence=c["confidence"]
                ))

            # Sample Findings & Obligations
            r_ob = gemini_service.extract_risks_and_obligations("")
            for f in r_ob["findings"]:
                db.add(Finding(
                    document_id=sample_doc.id,
                    finding_title=f["finding_title"],
                    category=f["category"],
                    impact_level=f["impact_level"],
                    explanation=f["explanation"],
                    supporting_excerpt=f["supporting_excerpt"],
                    page_number=f["page_number"],
                    recommended_questions=f["recommended_questions"],
                    suggested_next_step=f["suggested_next_step"],
                    confidence=f["confidence"]
                ))
            for ob in r_ob["obligations"]:
                db.add(Obligation(
                    document_id=sample_doc.id,
                    description=ob["description"],
                    responsible_party=ob["responsible_party"],
                    due_date=ob["due_date"],
                    trigger_condition=ob["trigger_condition"],
                    status=ob["status"]
                ))

            # Sample Revised Offer
            sample_rev = Document(
                user_id=demo_user.id,
                filename="employment_agreement_revised.pdf",
                document_type="Employment Agreement (Revised Offer)",
                storage_key="sample_data/employment_agreement_revised.txt",
                processing_status="completed",
                page_count=2,
                jurisdiction="India"
            )
            db.add(sample_rev)
            db.commit()

    finally:
        db.close()

# Initial seed
seed_demo_data()

@asynccontextmanager
async def lifespan(app: FastAPI):
    seed_demo_data()
    yield

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    description="LegalMind AI — Production-Grade AI Legal Document Intelligence & Access Platform",
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(auth.router, prefix=settings.API_V1_STR)
app.include_router(documents.router, prefix=settings.API_V1_STR)
app.include_router(analysis.router, prefix=settings.API_V1_STR)
app.include_router(ai.router, prefix=settings.API_V1_STR)
app.include_router(exports.router, prefix=settings.API_V1_STR)

@app.get("/")
def root():
    return {
        "name": settings.PROJECT_NAME,
        "version": settings.VERSION,
        "status": "online",
        "docs_url": "/docs"
    }
