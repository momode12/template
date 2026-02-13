import os
from dotenv import load_dotenv

# Charger les variables définies dans .env
load_dotenv()

class Config:
    FRONTEND_URL = os.getenv("FRONTEND_URL", "http://localhost:5173")

    SECRET_KEY = os.getenv("SECRET_KEY", "dev-secret-key")
    JWT_SECRET_KEY = os.getenv("JWT_SECRET_KEY", "dev-jwt-secret")

    SQLALCHEMY_DATABASE_URI = os.getenv(
        "DATABASE_URL",
        "postgresql+psycopg2://postgres:password@localhost:5432/ma_base"
    )
    SQLALCHEMY_TRACK_MODIFICATIONS = False

    # ==========================================
    # CONFIGURATION JWT - SOLUTION AU "Subject must be a string"
    # ==========================================
    
    JWT_TOKEN_LOCATION = ["headers"]
    JWT_HEADER_NAME = "Authorization"
    JWT_HEADER_TYPE = "Bearer"
    
    # ✅ IMPORTANT: Permettre les identity de type int (user.id)
    JWT_IDENTITY_CLAIM = "sub"  # Claim par défaut
    JWT_ENCODE_ISSUER = None
    JWT_DECODE_AUDIENCE = None
    
    # Option 1: Ne pas vérifier le type (accepte int et str)
    # JWT_IDENTITY_TYPE_CHECK = False  # Désactive la vérification de type
    
    # Option 2 (RECOMMANDÉE): Convertir automatiquement en string
    # On va utiliser des callbacks personnalisés dans app.py
    
    # Debug
    print(f"🔑 JWT_SECRET_KEY: {JWT_SECRET_KEY[:10]}...")
    print(f"🌐 FRONTEND_URL: {FRONTEND_URL}")