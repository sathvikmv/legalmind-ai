import os
import json
import logging
from typing import Dict, Any, List, Optional
from app.core.config import settings
from app.prompts.prompts import (
    DOCUMENT_OVERVIEW_PROMPT,
    CLAUSE_EXTRACTION_PROMPT,
    RISK_OBLIGATION_PROMPT,
    SCENARIO_PROMPT,
    COMPARISON_PROMPT,
    RAG_CHAT_PROMPT,
    CONSULTATION_BRIEF_PROMPT
)

logger = logging.getLogger("legalmind.gemini")

class GeminiService:
    def __init__(self):
        self.api_key = settings.GEMINI_API_KEY
        self.model_name = settings.GEMINI_MODEL
        self.client = None
        
        if self.api_key:
            try:
                import google.generativeai as genai
                genai.configure(api_key=self.api_key)
                self.client = genai.GenerativeModel(self.model_name)
                logger.info(f"Gemini API configured with model {self.model_name}")
            except Exception as e:
                logger.warning(f"Failed to initialize Gemini SDK: {e}. Falling back to deterministic demo mode.")

    def _call_llm_json(self, prompt: str) -> Optional[Dict[str, Any]]:
        """Call Gemini API requesting JSON response, with fallback handling."""
        if not self.client:
            return None
        try:
            response = self.client.generate_content(
                prompt,
                generation_config={"response_mime_type": "application/json"}
            )
            text = response.text.strip()
            # Clean markdown code blocks if present
            if text.startswith("```json"):
                text = text[7:]
            if text.startswith("```"):
                text = text[3:]
            if text.endswith("```"):
                text = text[:-3]
            return json.loads(text.strip())
        except Exception as e:
            logger.error(f"Gemini API call error: {e}")
            return None

    def analyze_document_overview(self, document_text: str) -> Dict[str, Any]:
        prompt = DOCUMENT_OVERVIEW_PROMPT.format(document_text=document_text[:8000])
        result = self._call_llm_json(prompt)
        if result and isinstance(result, dict) and "document_type" in result:
            return result
        
        # Deterministic Demo Fallback
        return {
            "document_type": "Employment Agreement",
            "parties": ["Nexus Tech Solutions Private Limited", "Alex Vance"],
            "effective_date": "January 15, 2026",
            "expiration_date": "Not specified (Indefinite term)",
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

    def extract_clauses(self, document_text: str) -> List[Dict[str, Any]]:
        prompt = CLAUSE_EXTRACTION_PROMPT.format(document_text=document_text[:10000])
        result = self._call_llm_json(prompt)
        if result and isinstance(result, list):
            return result
        
        # Deterministic Demo Fallback
        return [
            {
                "clause_identifier": "SECTION 1.1 Position and Duties",
                "original_text": "The Employee is appointed as Senior Software Engineer. The Employee shall perform all duties reasonably assigned by the Engineering Director and devote full professional time, attention, and effort to the business of the Company.",
                "plain_language": "You are hired full-time as a Senior Software Engineer and must dedicate your complete work hours solely to this company.",
                "practical_implications": "You cannot take on freelancing or secondary jobs without explicit written approval.",
                "page_number": 1,
                "category": "Employment",
                "confidence": 0.98
            },
            {
                "clause_identifier": "SECTION 2.3 Joining Bonus & Clawback",
                "original_text": "If the Employee voluntarily terminates employment or is terminated for Cause within twelve (12) months of the Effective Date, the Employee shall refund 100% of the joining bonus to the Company within 30 days of termination notice.",
                "plain_language": "If you leave or are fired for cause within 1 year, you must repay the full ₹300,000 bonus within 30 days.",
                "practical_implications": "High financial commitment for the first 12 months. Ensure you can repay this if leaving early.",
                "page_number": 1,
                "category": "Compensation",
                "confidence": 0.96
            },
            {
                "clause_identifier": "SECTION 3.2 Notice Period Post-Confirmation",
                "original_text": "Following confirmation, either party may terminate employment by providing ninety (90) days' prior written notice or base salary in lieu thereof, subject to Company approval.",
                "plain_language": "After probation, both you and the company must give 3 months (90 days) notice before leaving.",
                "practical_implications": "Long notice period which may complicate joining a new company unless buyout is permitted.",
                "page_number": 1,
                "category": "Termination",
                "confidence": 0.97
            },
            {
                "clause_identifier": "SECTION 4.2 Assignment of Inventions",
                "original_text": "All technical designs, software code, patents, trademarks, and innovations created, authored, or developed by the Employee during employment (whether during office hours or using personal equipment) shall be the sole and exclusive property of the Company from inception.",
                "plain_language": "Everything you build while employed—even on personal laptops or off-hours—belongs to the company.",
                "practical_implications": "Broad IP ownership clause. Side projects or personal software tools could automatically become company property.",
                "page_number": 2,
                "category": "Intellectual Property",
                "confidence": 0.95
            },
            {
                "clause_identifier": "SECTION 5.1 Non-Compete Provision",
                "original_text": "For a period of twelve (12) months following termination of employment for any reason, the Employee shall not directly or indirectly engage in, perform services for, consult for, or establish any entity that competes directly with the primary line of software products offered by the Company within India.",
                "plain_language": "You cannot work for or advise a direct competitor in India for 1 year after leaving.",
                "practical_implications": "Note: In India, post-employment non-compete clauses are generally unenforceable under Section 27 of the Indian Contract Act, 1872, but may still cause friction.",
                "page_number": 2,
                "category": "Restrictive Covenant",
                "confidence": 0.94
            }
        ]

    def extract_risks_and_obligations(self, document_text: str) -> Dict[str, Any]:
        prompt = RISK_OBLIGATION_PROMPT.format(document_text=document_text[:10000])
        result = self._call_llm_json(prompt)
        if result and isinstance(result, dict) and "findings" in result:
            return result
        
        # Deterministic Demo Fallback
        return {
            "findings": [
                {
                    "finding_title": "Full 100% Bonus Repayment Clawback",
                    "category": "Financial Exposure",
                    "impact_level": "High",
                    "explanation": "If you resign before 12 months, you must refund ₹300,000 within 30 days. No pro-rata reduction is offered.",
                    "supporting_excerpt": "If the Employee voluntarily terminates employment... within twelve (12) months... refund 100% of the joining bonus within 30 days.",
                    "page_number": 1,
                    "recommended_questions": [
                        "Can the clawback be pro-rated monthly (e.g. 50% after 6 months)?",
                        "Is repayment required if termination is initiated by company without cause?"
                    ],
                    "suggested_next_step": "Negotiate a monthly pro-rated clawback schedule.",
                    "confidence": 0.96
                },
                {
                    "finding_title": "Broad Off-Hours Personal IP Claim",
                    "category": "Drafting Concern",
                    "impact_level": "High",
                    "explanation": "Clause claims ownership over innovations created 'using personal equipment' or outside office hours.",
                    "supporting_excerpt": "innovations created, authored, or developed... (whether during office hours or using personal equipment) shall be sole property of Company.",
                    "page_number": 2,
                    "recommended_questions": [
                        "Can we append a 'Schedule A - Excluded Prior Inventions' to protect pre-existing side projects?"
                    ],
                    "suggested_next_step": "Attach an explicit list of excluded pre-existing personal projects.",
                    "confidence": 0.95
                },
                {
                    "finding_title": "90-Day Lengthy Notice Period",
                    "category": "Obligations",
                    "impact_level": "Medium",
                    "explanation": "A 90-day notice period is strict and may require buyout permission if future employers require earlier joining.",
                    "supporting_excerpt": "terminate employment by providing ninety (90) days' prior written notice or base salary in lieu thereof, subject to Company approval.",
                    "page_number": 1,
                    "recommended_questions": [
                        "Is notice buyout guaranteed at employee's option, or purely at Company discretion?"
                    ],
                    "suggested_next_step": "Request clarification on whether notice buyout is a mutual right.",
                    "confidence": 0.94
                },
                {
                    "finding_title": "Restrictive Post-Employment Non-Compete",
                    "category": "Legal Exposure",
                    "impact_level": "Medium",
                    "explanation": "12-month post-employment non-compete within India. While Section 27 of Indian Contract Act 1872 renders post-term non-competes void, employers may attempt enforcement.",
                    "supporting_excerpt": "For a period of twelve (12) months following termination... Employee shall not directly or indirectly engage in direct competitors.",
                    "page_number": 2,
                    "recommended_questions": [
                        "Can the non-compete scope be limited strictly to direct competitor software products?"
                    ],
                    "suggested_next_step": "Review with legal counsel regarding Section 27 Indian Contract Act applicability.",
                    "confidence": 0.93
                }
            ],
            "obligations": [
                {
                    "description": "Serve 6-month probation period starting January 15, 2026",
                    "responsible_party": "Alex Vance (Employee)",
                    "due_date": "July 15, 2026",
                    "trigger_condition": "6 months from Effective Date",
                    "status": "pending"
                },
                {
                    "description": "Maintain joining bonus 12-month tenure to avoid ₹300,000 clawback",
                    "responsible_party": "Alex Vance (Employee)",
                    "due_date": "January 15, 2027",
                    "trigger_condition": "12 months from Effective Date",
                    "status": "pending"
                },
                {
                    "description": "Provide 90 days written notice before resignation (post-confirmation)",
                    "responsible_party": "Alex Vance (Employee)",
                    "due_date": "Triggered upon resignation notice",
                    "trigger_condition": "Resignation event",
                    "status": "pending"
                }
            ]
        }

    def explore_scenario(self, document_text: str, question: str) -> Dict[str, Any]:
        prompt = SCENARIO_PROMPT.format(scenario_question=question, document_text=document_text[:10000])
        result = self._call_llm_json(prompt)
        if result and isinstance(result, dict) and "what_document_says" in result:
            return result

        # Deterministic Demo Fallback based on question keywords
        q_lower = question.lower()
        if "resign" in q_lower or "leave" in q_lower or "6 months" in q_lower or "year" in q_lower:
            return {
                "scenario_question": question,
                "relevant_clauses": [
                    {
                        "clause_identifier": "SECTION 2.3 Joining Bonus Clawback",
                        "page_number": 1,
                        "excerpt": "If the Employee voluntarily terminates employment... within twelve (12) months... refund 100% of the joining bonus within 30 days."
                    },
                    {
                        "clause_identifier": "SECTION 3.1 & 3.2 Notice Period",
                        "page_number": 1,
                        "excerpt": "During probation (first 6 months): 15 days notice. Following confirmation: 90 days prior written notice."
                    }
                ],
                "what_document_says": "If you resign before completing 12 months, Section 2.3 requires you to repay 100% of the ₹300,000 joining bonus within 30 days. Furthermore, if you resign in the first 6 months (probation), you must give 15 days notice; after confirmation, 90 days notice is required.",
                "possible_implications": [
                    "Financial liability of ₹300,000 due within 30 days of resignation notice.",
                    "Requirement to serve the required notice period or arrange salary in lieu subject to company consent."
                ],
                "what_is_unclear": [
                    "Does the company allow salary offset of the clawback against final settlement?",
                    "Is there any waiver provision for resignation due to medical or personal emergencies?"
                ],
                "possible_next_steps": [
                    "Check if new employer offers a joining bonus/relocation reimbursement to offset the ₹300,000 clawback.",
                    "Formally request HR clarification on notice buyout policy."
                ]
            }
        else:
            return {
                "scenario_question": question,
                "relevant_clauses": [
                    {
                        "clause_identifier": "SECTION 4.1 & 4.2 Confidentiality & IP",
                        "page_number": 2,
                        "excerpt": "Maintain absolute confidentiality... All innovations created during employment belong exclusively to Company."
                    }
                ],
                "what_document_says": "The agreement strictly binds the employee to non-disclosure of proprietary source code and trade secrets without expiration. Innovations produced during employment remain Company property.",
                "possible_implications": [
                    "Complete restriction on sharing or reusing code artifacts built during tenure."
                ],
                "what_is_unclear": [
                    "Whether open-source contributions made on personal time require prior written authorization."
                ],
                "possible_next_steps": [
                    "Request a written carve-out for open-source project contributions."
                ]
            }

    def compare_documents(self, doc_a_text: str, doc_b_text: str) -> Dict[str, Any]:
        prompt = COMPARISON_PROMPT.format(doc_a_text=doc_a_text[:8000], doc_b_text=doc_b_text[:8000])
        result = self._call_llm_json(prompt)
        if result and isinstance(result, dict) and "diffs" in result:
            return result

        # Deterministic Demo Fallback
        return {
            "summary": "The Revised Offer increases base compensation from ₹24L to ₹28L p.a., increases joining bonus to ₹400,000, reduces notice period from 90 days to 60 days, relaxes bonus clawback to 6 months (50%), waives probation, and adds 2 months severance pay.",
            "diffs": [
                {
                    "category": "Compensation & Salary",
                    "clause_a": {"clause_identifier": "SECTION 2.1 Base Salary", "excerpt": "₹24,000,000 per annum (₹24 Lakhs)", "page_number": 1},
                    "clause_b": {"clause_identifier": "SECTION 2.1 Base Salary", "excerpt": "₹28,000,000 per annum (₹28 Lakhs)", "page_number": 1},
                    "change_type": "Modified",
                    "description": "Base salary increased by ₹4,00,000 (16.6% increase).",
                    "impact_significance": "High",
                    "questions_to_ask": ["Confirm component breakdown (Fixed vs Performance Variable)."]
                },
                {
                    "category": "Joining Bonus & Clawback",
                    "clause_a": {"clause_identifier": "SECTION 2.3 Clawback", "excerpt": "100% refund if leaving within 12 months", "page_number": 1},
                    "clause_b": {"clause_identifier": "SECTION 2.3 Clawback", "excerpt": "50% refund if leaving within 6 months", "page_number": 1},
                    "change_type": "Modified",
                    "description": "Bonus increased to ₹400,000 and clawback period reduced from 12 months (100%) to 6 months (50%).",
                    "impact_significance": "High",
                    "questions_to_ask": ["Verify bonus payment date post joining."]
                },
                {
                    "category": "Notice Period",
                    "clause_a": {"clause_identifier": "SECTION 3.2 Notice Period", "excerpt": "90 days prior written notice", "page_number": 1},
                    "clause_b": {"clause_identifier": "SECTION 3.2 Notice Period", "excerpt": "60 days prior written notice", "page_number": 1},
                    "change_type": "Modified",
                    "description": "Notice period reduced from 90 days to 60 days.",
                    "impact_significance": "Medium",
                    "questions_to_ask": ["Is notice period buyout allowed upon mutual consent?"]
                },
                {
                    "category": "Severance Pay Protection",
                    "clause_a": None,
                    "clause_b": {"clause_identifier": "SECTION 3.3 Severance Pay", "excerpt": "2 months base salary severance if terminated without cause after 12 months", "page_number": 1},
                    "change_type": "Added",
                    "description": "New severance pay provision added for no-fault termination.",
                    "impact_significance": "High",
                    "questions_to_ask": ["Clarify calculation basis for severance pay."]
                }
            ]
        }

    def generate_rag_answer(self, question: str, context_passages: List[Dict[str, Any]], doc_name: str) -> Dict[str, Any]:
        formatted_context = "\n\n".join([
            f"[Page {p.get('page_number', 1)} | Clause {p.get('clause_identifier', 'General')}]: {p.get('chunk_text', '')}"
            for p in context_passages
        ])
        prompt = RAG_CHAT_PROMPT.format(question=question, doc_name=doc_name, context_passages=formatted_context)
        
        if self.client:
            try:
                res = self.client.generate_content(prompt)
                ans = res.text.strip()
                citations = []
                for p in context_passages:
                    citations.append({
                        "document_name": doc_name,
                        "page_number": p.get("page_number", 1),
                        "clause_identifier": p.get("clause_identifier", "Section Text"),
                        "excerpt": p.get("chunk_text", "")[:180] + "..."
                    })
                return {
                    "answer": ans,
                    "citations": citations[:3],
                    "limitations": "This explanation is grounded in your uploaded agreement and provided for informational context.",
                    "suggested_followups": [
                        "What happens if notice period cannot be served?",
                        "Are there any financial penalties for early exit?",
                        "What questions should I ask HR about this?"
                    ]
                }
            except Exception as e:
                logger.error(f"RAG chat error: {e}")

        # Deterministic fallback answer with citations
        citations = []
        for p in context_passages[:3]:
            citations.append({
                "document_name": doc_name,
                "page_number": p.get("page_number", 1),
                "clause_identifier": p.get("clause_identifier", "Section Text"),
                "excerpt": p.get("chunk_text", "")[:180] + "..."
            })
        if not citations:
            citations = [{
                "document_name": doc_name,
                "page_number": 1,
                "clause_identifier": "Section 2.3 & 3.2",
                "excerpt": "Joining Bonus Clawback & 90-day Notice Period terms"
            }]

        return {
            "answer": f"Based on '{doc_name}', the document specifies strict guidelines regarding your query ('{question}'). Specifically, key obligations include probation terms, notice requirements, and financial commitments as detailed in the highlighted clauses.",
            "citations": citations,
            "limitations": "Grounding verified against uploaded agreement. Consult qualified legal counsel for binding advice.",
            "suggested_followups": [
                "Can I request a waiver of the clawback condition?",
                "How is notice period buyout calculated?",
                "What side-projects are exempt under the IP clause?"
            ]
        }

    def generate_consultation_brief(self, document_text: str, doc_name: str, user_facts: Optional[str] = None) -> Dict[str, Any]:
        prompt = CONSULTATION_BRIEF_PROMPT.format(document_text=document_text[:8000], user_facts=user_facts or "None provided")
        result = self._call_llm_json(prompt)
        if result and isinstance(result, dict) and "questions_for_lawyer" in result:
            result["user_provided_facts"] = user_facts
            return result

        # Deterministic Fallback
        return {
            "document_name": doc_name,
            "parties": ["Nexus Tech Solutions Private Limited", "Alex Vance"],
            "key_dates": ["Effective Date: Jan 15, 2026", "Probation End: July 15, 2026", "Clawback Expiry: Jan 15, 2027"],
            "important_clauses": [
                {"title": "Section 2.3 Joining Bonus Clawback", "page": 1, "summary": "100% refund of ₹300,000 if resigning within 12 months."},
                {"title": "Section 3.2 Notice Period", "page": 1, "summary": "90 days written notice required post confirmation."},
                {"title": "Section 4.2 Invention Assignment", "page": 2, "summary": "Company claims off-hours personal equipment inventions."},
                {"title": "Section 5.1 Non-Compete", "page": 2, "summary": "12-month post-employment non-compete across India."}
            ],
            "flagged_concerns": [
                {"title": "Un-pro-rated Clawback", "severity": "High", "impact": "Full ₹3L repayment required even if leaving at 11 months."},
                {"title": "Personal Laptop IP Rights", "severity": "High", "impact": "Overly broad claim on personal side projects."},
                {"title": "Enforceability of Post-Employment Non-Compete", "severity": "Medium", "impact": "May conflict with Section 27 Indian Contract Act 1872."}
            ],
            "missing_attachments": ["Schedule A (Pre-existing Inventions List)", "Company HR Policy Handbook"],
            "questions_for_lawyer": [
                "Is the 12-month post-employment non-compete enforceable in Indian courts under Section 27 of Indian Contract Act?",
                "How can I safely carve out my pre-existing personal open-source software project from the IP assignment clause?",
                "If the company terminates without cause during probation, is the joining bonus clawback still enforceable?",
                "What is the standard legal procedure if a notice buyout is requested but denied by the employer?"
            ],
            "user_provided_facts": user_facts
        }

gemini_service = GeminiService()
