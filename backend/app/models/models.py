from datetime import datetime, timezone
from sqlalchemy import Column, Integer, String, Text, DateTime, ForeignKey, Boolean, Float, JSON
from sqlalchemy.orm import relationship
from app.core.database import Base

class User(Base):
    __tablename__ = "users"

    id = Column(Integer, primary_key=True, index=True)
    email = Column(String, unique=True, index=True, nullable=False)
    full_name = Column(String, nullable=True)
    password_hash = Column(String, nullable=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    documents = relationship("Document", back_populates="owner", cascade="all, delete-orphan")
    comparisons = relationship("Comparison", back_populates="owner", cascade="all, delete-orphan")
    conversations = relationship("Conversation", back_populates="owner", cascade="all, delete-orphan")
    briefs = relationship("ConsultationBrief", back_populates="owner", cascade="all, delete-orphan")

class Document(Base):
    __tablename__ = "documents"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    filename = Column(String, nullable=False)
    document_type = Column(String, default="Employment Agreement")  # e.g., Employment, Rental, Vendor, Notice
    storage_key = Column(String, nullable=False)
    file_hash = Column(String, nullable=True)
    processing_status = Column(String, default="pending")  # pending, processing, completed, failed
    page_count = Column(Integer, default=1)
    jurisdiction = Column(String, default="India")
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))
    deleted_at = Column(DateTime, nullable=True)
    
    # Overview metadata JSON
    overview_json = Column(JSON, nullable=True)

    owner = relationship("User", back_populates="documents")
    chunks = relationship("DocumentChunk", back_populates="document", cascade="all, delete-orphan")
    clauses = relationship("Clause", back_populates="document", cascade="all, delete-orphan")
    findings = relationship("Finding", back_populates="document", cascade="all, delete-orphan")
    obligations = relationship("Obligation", back_populates="document", cascade="all, delete-orphan")

class DocumentChunk(Base):
    __tablename__ = "document_chunks"

    id = Column(Integer, primary_key=True, index=True)
    document_id = Column(Integer, ForeignKey("documents.id"), nullable=False)
    chunk_text = Column(Text, nullable=False)
    page_number = Column(Integer, default=1)
    clause_identifier = Column(String, nullable=True)
    embedding_json = Column(JSON, nullable=True)
    metadata_json = Column(JSON, nullable=True)

    document = relationship("Document", back_populates="chunks")

class Clause(Base):
    __tablename__ = "clauses"

    id = Column(Integer, primary_key=True, index=True)
    document_id = Column(Integer, ForeignKey("documents.id"), nullable=False)
    clause_identifier = Column(String, nullable=False)
    original_text = Column(Text, nullable=False)
    plain_language = Column(Text, nullable=False)
    practical_implications = Column(Text, nullable=True)
    page_number = Column(Integer, default=1)
    category = Column(String, default="General")  # Compensation, Termination, IP, Restrictive, Liability, Notice
    confidence = Column(Float, default=0.95)

    document = relationship("Document", back_populates="clauses")
    findings = relationship("Finding", back_populates="clause")
    obligations = relationship("Obligation", back_populates="clause")

class Finding(Base):
    __tablename__ = "findings"

    id = Column(Integer, primary_key=True, index=True)
    document_id = Column(Integer, ForeignKey("documents.id"), nullable=False)
    clause_id = Column(Integer, ForeignKey("clauses.id"), nullable=True)
    category = Column(String, nullable=False)  # Financial Exposure, Obligations, Drafting Concern, Legal Exposure
    impact_level = Column(String, nullable=False)  # High, Medium, Low, Informational
    finding_title = Column(String, nullable=False)
    explanation = Column(Text, nullable=False)
    supporting_excerpt = Column(Text, nullable=False)
    page_number = Column(Integer, default=1)
    recommended_questions = Column(JSON, nullable=True)
    suggested_next_step = Column(Text, nullable=True)
    confidence = Column(Float, default=0.92)

    document = relationship("Document", back_populates="findings")
    clause = relationship("Clause", back_populates="findings")

class Obligation(Base):
    __tablename__ = "obligations"

    id = Column(Integer, primary_key=True, index=True)
    document_id = Column(Integer, ForeignKey("documents.id"), nullable=False)
    clause_id = Column(Integer, ForeignKey("clauses.id"), nullable=True)
    description = Column(Text, nullable=False)
    responsible_party = Column(String, nullable=False)
    due_date = Column(String, nullable=True)
    trigger_condition = Column(Text, nullable=True)
    status = Column(String, default="pending")  # pending, confirmed, completed
    confidence = Column(Float, default=0.90)

    document = relationship("Document", back_populates="obligations")
    clause = relationship("Clause", back_populates="obligations")

class Comparison(Base):
    __tablename__ = "comparisons"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    document_a_id = Column(Integer, ForeignKey("documents.id"), nullable=False)
    document_b_id = Column(Integer, ForeignKey("documents.id"), nullable=False)
    results_json = Column(JSON, nullable=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    owner = relationship("User", back_populates="comparisons")

class Conversation(Base):
    __tablename__ = "conversations"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    document_id = Column(Integer, ForeignKey("documents.id"), nullable=False)
    title = Column(String, default="Document Q&A")
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    owner = relationship("User", back_populates="conversations")
    messages = relationship("Message", back_populates="conversation", cascade="all, delete-orphan")

class Message(Base):
    __tablename__ = "messages"

    id = Column(Integer, primary_key=True, index=True)
    conversation_id = Column(Integer, ForeignKey("conversations.id"), nullable=False)
    role = Column(String, nullable=False)  # user or assistant
    content = Column(Text, nullable=False)
    citations_json = Column(JSON, nullable=True)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    conversation = relationship("Conversation", back_populates="messages")

class ConsultationBrief(Base):
    __tablename__ = "consultation_briefs"

    id = Column(Integer, primary_key=True, index=True)
    user_id = Column(Integer, ForeignKey("users.id"), nullable=False)
    document_id = Column(Integer, ForeignKey("documents.id"), nullable=False)
    brief_json = Column(JSON, nullable=False)
    created_at = Column(DateTime, default=lambda: datetime.now(timezone.utc))

    owner = relationship("User", back_populates="briefs")
