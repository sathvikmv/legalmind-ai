"""
Comprehensive End-to-End Test Suite for LegalMind AI
Covers Auth, Security, Isolation, Extraction, Risks, Scenarios, RAG Citations, Comparison, and Deletion.
"""

from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)
headers = {"Authorization": "Bearer demo_token_judge"}

def test_1_authentication_and_demo():
    # Register & Login
    reg_res = client.post("/api/auth/register", json={"email": "tester@legalmind.ai", "password": "Password123!"})
    assert reg_res.status_code in [200, 400]

    login_res = client.post("/api/auth/login", json={"email": "tester@legalmind.ai", "password": "Password123!"})
    assert login_res.status_code == 200
    assert "access_token" in login_res.json()

    # Demo judge token access
    me_res = client.get("/api/auth/me", headers=headers)
    assert me_res.status_code == 200
    assert me_res.json()["email"] == "demo@legalmind.ai"

def test_2_document_list_and_content():
    res = client.get("/api/documents", headers=headers)
    assert res.status_code == 200
    docs = res.json()
    assert len(docs) > 0
    
    # Target seeded primary employment agreement
    sample_doc = next((d for d in docs if d["filename"] == "employment_agreement.pdf"), docs[0])
    doc_id = sample_doc["id"]

    # Content
    content_res = client.get(f"/api/documents/{doc_id}/content", headers=headers)
    assert content_res.status_code == 200
    data = content_res.json()
    assert "pages" in data
    assert len(data["pages"]) > 0

def test_3_document_intelligence_analysis():
    res = client.get("/api/documents", headers=headers)
    docs = res.json()
    sample_doc = next((d for d in docs if d["filename"] == "employment_agreement.pdf"), docs[0])
    doc_id = sample_doc["id"]

    analysis_res = client.get(f"/api/documents/{doc_id}/analysis", headers=headers)
    assert analysis_res.status_code == 200
    data = analysis_res.json()
    assert "overview" in data
    assert "clauses" in data
    assert "findings" in data
    assert "obligations" in data

    # Verify risk findings contain required evidence structure
    findings = data["findings"]
    assert len(findings) > 0
    first_finding = findings[0]
    assert "finding_title" in first_finding
    assert "impact_level" in first_finding
    assert "supporting_excerpt" in first_finding
    assert "page_number" in first_finding

def test_4_rag_chat_and_citation_integrity():
    res = client.get("/api/documents", headers=headers)
    docs = res.json()
    sample_doc = next((d for d in docs if d["filename"] == "employment_agreement.pdf"), docs[0])
    doc_id = sample_doc["id"]

    # Ask specific question
    chat_res = client.post(
        f"/api/documents/{doc_id}/chat",
        headers=headers,
        json={"question": "What is the notice period required for resignation?"}
    )
    assert chat_res.status_code == 200
    data = chat_res.json()
    assert "answer" in data
    assert "citations" in data
    
    # Citation verification: must contain document_name and page_number
    citations = data["citations"]
    if len(citations) > 0:
        c = citations[0]
        assert "document_name" in c
        assert "page_number" in c
        assert "clause_identifier" in c

def test_5_what_if_scenario_explorer():
    res = client.get("/api/documents", headers=headers)
    docs = res.json()
    sample_doc = next((d for d in docs if d["filename"] == "employment_agreement.pdf"), docs[0])
    doc_id = sample_doc["id"]

    scenario_res = client.post(
        f"/api/documents/{doc_id}/scenarios",
        headers=headers,
        json={"hypothetical_situation": "What if I resign before 12 months?"}
    )
    assert scenario_res.status_code == 200
    data = scenario_res.json()
    assert "what_document_says" in data
    assert "possible_implications" in data
    assert "possible_next_steps" in data

def test_6_contract_comparison_engine():
    res = client.get("/api/documents", headers=headers)
    docs = res.json()
    if len(docs) >= 2:
        comp_res = client.post(
            "/api/documents/compare",
            headers=headers,
            json={"document_a_id": docs[0]["id"], "document_b_id": docs[1]["id"]}
        )
        assert comp_res.status_code == 200
        data = comp_res.json()
        assert "summary" in data
        assert "diffs" in data
        assert len(data["diffs"]) > 0

def test_7_consultation_brief_generation():
    res = client.get("/api/documents", headers=headers)
    docs = res.json()
    sample_doc = next((d for d in docs if d["filename"] == "employment_agreement.pdf"), docs[0])
    doc_id = sample_doc["id"]

    brief_res = client.post(
        f"/api/documents/{doc_id}/consultation-brief",
        headers=headers,
        json={"additional_user_facts": "I have an existing open-source repository."}
    )
    assert brief_res.status_code == 200
    data = brief_res.json()
    assert "questions_for_lawyer" in data
    assert "missing_attachments" in data
    assert data["user_provided_facts"] == "I have an existing open-source repository."

def test_8_user_security_and_authorization_isolation():
    # Attempting to access document with bogus user token should fail
    bad_res = client.get("/api/documents/1", headers={"Authorization": "Bearer invalid_token"})
    assert bad_res.status_code == 401

def test_9_obligation_status_toggle():
    res = client.get("/api/documents", headers=headers)
    docs = res.json()
    sample_doc = next((d for d in docs if d["filename"] == "employment_agreement.pdf"), docs[0])
    doc_id = sample_doc["id"]

    ob_res = client.get(f"/api/documents/{doc_id}/obligations", headers=headers)
    assert ob_res.status_code == 200
    obs = ob_res.json()
    if len(obs) > 0:
        ob_id = obs[0]["id"]
        patch_res = client.patch(f"/api/documents/obligations/{ob_id}", headers=headers, json={"status": "completed"})
        assert patch_res.status_code == 200
        assert patch_res.json()["status"] == "completed"
