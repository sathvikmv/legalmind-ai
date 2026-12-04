from pydantic import BaseModel, EmailStr, Field, ConfigDict
from typing import List, Optional, Any, Dict
from datetime import datetime

# Auth Schemas
class UserRegister(BaseModel):
    email: str
    password: str
    full_name: Optional[str] = None

class UserLogin(BaseModel):
    email: str
    password: str

class UserResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    email: str
    full_name: Optional[str] = None
    created_at: datetime

class TokenResponse(BaseModel):
    access_token: str
    token_type: str = "bearer"
    user: UserResponse

# Document Schemas
class DocumentResponse(BaseModel):
    model_config = ConfigDict(from_attributes=True)

    id: int
    filename: str
    document_type: str
    processing_status: str
    page_count: int
    jurisdiction: str
    created_at: datetime

# Clause & Intelligence Schemas
class ClauseSchema(BaseModel):
    id: Optional[int] = None
    clause_identifier: str
    original_text: str
    plain_language: str
    practical_implications: Optional[str] = None
    page_number: int = 1
    category: str = "General"
    confidence: float = 0.95

class FindingSchema(BaseModel):
    id: Optional[int] = None
    finding_title: str
    category: str
    impact_level: str  # High, Medium, Low, Informational
    explanation: str
    supporting_excerpt: str
    page_number: int = 1
    recommended_questions: Optional[List[str]] = []
    suggested_next_step: Optional[str] = None
    confidence: float = 0.92

class ObligationSchema(BaseModel):
    id: Optional[int] = None
    description: str
    responsible_party: str
    due_date: Optional[str] = None
    trigger_condition: Optional[str] = None
    status: str = "pending"
    clause_id: Optional[int] = None

class DocumentOverviewSchema(BaseModel):
    document_type: str
    parties: List[str]
    effective_date: Optional[str] = None
    expiration_date: Optional[str] = None
    governing_law: Optional[str] = None
    financial_summary: Optional[str] = None
    key_obligations: List[str] = []
    termination_summary: Optional[str] = None
    missing_provisions: List[str] = []

class DocumentAnalysisResponse(BaseModel):
    document_id: int
    overview: DocumentOverviewSchema
    clauses: List[ClauseSchema]
    findings: List[FindingSchema]
    obligations: List[ObligationSchema]

# Chat Schemas
class CitationSchema(BaseModel):
    document_name: str
    page_number: int
    clause_identifier: str
    excerpt: str

class ChatRequest(BaseModel):
    question: str
    jurisdiction: Optional[str] = None
    general_mode: bool = False

class ChatResponse(BaseModel):
    answer: str
    citations: List[CitationSchema]
    limitations: Optional[str] = None
    suggested_followups: List[str] = []

# Scenario Schemas
class ScenarioRequest(BaseModel):
    hypothetical_situation: str

class ScenarioResponse(BaseModel):
    scenario_question: str
    relevant_clauses: List[Dict[str, Any]]
    what_document_says: str
    possible_implications: List[str]
    what_is_unclear: List[str]
    possible_next_steps: List[str]

# Comparison Schemas
class ComparisonRequest(BaseModel):
    document_a_id: int
    document_b_id: int

class ComparisonDiffItem(BaseModel):
    category: str
    clause_a: Optional[Dict[str, Any]] = None
    clause_b: Optional[Dict[str, Any]] = None
    change_type: str  # Added, Removed, Modified, Unchanged
    description: str
    impact_significance: str  # High, Medium, Low
    questions_to_ask: List[str]

class ComparisonResponse(BaseModel):
    id: Optional[int] = None
    document_a_name: str
    document_b_name: str
    summary: str
    diffs: List[ComparisonDiffItem]

# Consultation Brief Schemas
class BriefRequest(BaseModel):
    additional_user_facts: Optional[str] = None

class ConsultationBriefResponse(BaseModel):
    document_id: Optional[int] = None
    document_name: str
    parties: List[str]
    key_dates: List[str]
    important_clauses: List[Dict[str, Any]]
    flagged_concerns: List[Dict[str, Any]]
    missing_attachments: List[str]
    questions_for_lawyer: List[str]
    user_provided_facts: Optional[str] = None
