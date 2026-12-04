import os

class Settings:
    PROJECT_NAME: str = "LegalMind AI"
    VERSION: str = "1.0.0"
    API_V1_STR: str = "/api"
    
    SECRET_KEY: str = os.getenv("JWT_SECRET", "legalmind_super_secret_hackathon_key_2026")
    ALGORITHM: str = "HS256"
    ACCESS_TOKEN_EXPIRE_MINUTES: int = 60 * 24 * 7  # 7 days
    
    DATABASE_URL: str = os.getenv("DATABASE_URL", "sqlite:///./legalmind.db")
    GEMINI_API_KEY: str = os.getenv("GEMINI_API_KEY", "")
    GEMINI_MODEL: str = os.getenv("GEMINI_MODEL", "gemini-2.5-flash")
    
    DEMO_MODE: bool = os.getenv("DEMO_MODE", "true").lower() == "true"
    DEFAULT_JURISDICTION: str = os.getenv("DEFAULT_JURISDICTION", "India")
    UPLOAD_DIR: str = os.getenv("UPLOAD_DIR", "./uploaded_documents")

settings = Settings()

os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
