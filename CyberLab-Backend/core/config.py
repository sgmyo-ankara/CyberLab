from pydantic_settings import BaseSettings
from typing import List


class Settings(BaseSettings):
    PROJECT_NAME: str = "PentestMap API"

    # ------------------------------
    # DATABASE
    # ------------------------------
    DATABASE_URL: str

    # ------------------------------
    # FIREBASE
    # ------------------------------
    FIREBASE_CREDENTIALS: str = "firebase/firebase-admin.json"

    # ------------------------------
    # CORS (frontend domainleri)
    # ------------------------------
    BACKEND_CORS_ORIGINS: List[str] = []

    # ------------------------------
    # FRONTEND DOMAINS
    # ------------------------------
    FRONTEND_DOMAIN: str | None = None
    FRONTEND_DASHBOARD: str | None = None
    # ------------------------------
    # CLOUDFLARE
    # ------------------------------
    CF_TURNSTILE_SECRET: str
    class Config:
        env_file = ".env"


settings = Settings()
