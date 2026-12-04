from fastapi.testclient import TestClient
from app.main import app

client = TestClient(app)

def test_register_and_login():
    email = "testuser@legalmind.ai"
    password = "SecurePassword123!"
    
    # Register
    res = client.post("/api/auth/register", json={"email": email, "password": password, "full_name": "Test User"})
    assert res.status_code in [200, 400]  # 400 if already exists

    # Login
    login_res = client.post("/api/auth/login", json={"email": email, "password": password})
    assert login_res.status_code == 200
    data = login_res.json()
    assert "access_token" in data
    assert data["user"]["email"] == email

def test_demo_login_token():
    res = client.get("/api/auth/me", headers={"Authorization": "Bearer demo_token_judge"})
    assert res.status_code == 200
    assert res.json()["email"] == "demo@legalmind.ai"
