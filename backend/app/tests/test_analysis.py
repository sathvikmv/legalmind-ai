from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)
headers = {"Authorization": "Bearer demo_token_judge"}

def test_get_documents_and_analysis():
    # Fetch demo documents
    res = client.get("/api/documents", headers=headers)
    assert res.status_code == 200
    docs = res.json()
    assert len(docs) > 0
    doc_id = docs[0]["id"]

    # Fetch document analysis
    analysis_res = client.get(f"/api/documents/{doc_id}/analysis", headers=headers)
    assert analysis_res.status_code == 200
    data = analysis_res.json()
    assert "overview" in data
    assert "clauses" in data
    assert "findings" in data
    assert "obligations" in data

def test_scenario_explorer():
    res = client.get("/api/documents", headers=headers)
    doc_id = res.json()[0]["id"]

    scenario_res = client.post(
        f"/api/documents/{doc_id}/scenarios",
        headers=headers,
        json={"hypothetical_situation": "What happens if I resign before 12 months?"}
    )
    assert scenario_res.status_code == 200
    data = scenario_res.json()
    assert "what_document_says" in data
    assert "relevant_clauses" in data

def test_document_comparison():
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
        assert "diffs" in data
