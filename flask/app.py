from flask import Flask
from config import Config
from extensions import db, jwt
from routes.__init__routes import create_routes
from datetime import datetime
from flask_cors import CORS

app = Flask(__name__)

# CORS
CORS(
    app,
    resources={
        r"/api/*": {
            "origins": [Config.FRONTEND_URL] if Config.FRONTEND_URL else "*",
            "methods": ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
            "allow_headers": ["Content-Type", "Authorization"],
            "supports_credentials": True,
        }
    },
)

# Config
app.config.from_object(Config)

@app.route("/server-time")
def server_time():
    now = datetime.utcnow()
    return f"Server UTC time is: {now.isoformat()}Z"

# Initialiser extensions
db.init_app(app)
jwt.init_app(app)

# ==========================================
# GESTIONNAIRES D'ERREURS JWT - SOLUTION AU 422
# ==========================================

@jwt.expired_token_loader
def expired_token_callback(jwt_header, jwt_payload):
    """Token expiré"""
    print("⚠️ JWT - Token expiré détecté")
    return {"error": "token_expired", "message": "Le token a expiré"}, 401

@jwt.invalid_token_loader
def invalid_token_callback(error):
    """Token invalide - C'EST ICI QUE LE 422 EST GÉNÉRÉ PAR DÉFAUT"""
    print(f"❌ JWT - Token invalide détecté: {error}")
    return {"error": "invalid_token", "message": "Token invalide ou signature incorrecte"}, 401

@jwt.unauthorized_loader
def missing_token_callback(error):
    """Token manquant dans le header Authorization"""
    print(f"⚠️ JWT - Token manquant: {error}")
    return {"error": "authorization_required", "message": "Token d'authentification requis"}, 401

@jwt.revoked_token_loader
def revoked_token_callback(jwt_header, jwt_payload):
    """Token révoqué (si blacklist activée)"""
    print("⚠️ JWT - Token révoqué détecté")
    return {"error": "token_revoked", "message": "Le token a été révoqué"}, 401

@jwt.token_verification_failed_loader
def token_verification_failed_callback(jwt_header, jwt_payload):
    """Échec de la vérification du token"""
    print(f"❌ JWT - Échec vérification token")
    print(f"   Header: {jwt_header}")
    print(f"   Payload: {jwt_payload}")
    return {"error": "token_verification_failed", "message": "Échec de la vérification du token"}, 401

# ==========================================
# FIN DES GESTIONNAIRES JWT
# ==========================================

# Créer les tables au démarrage
with app.app_context():
    db.create_all()
    print("✅ Base de données initialisée")

# Enregistrer les blueprints
create_routes(app)

@app.route("/")
def index():
    return "Welcome to the Flask Application!"

if __name__ == "__main__":
    print("🚀 Serveur Flask démarré sur http://localhost:5000")
    print(f"🌐 Frontend autorisé: {Config.FRONTEND_URL}")
    print(f"🔑 JWT configuré avec SECRET_KEY")
    app.run(host="0.0.0.0", port=5000, debug=True)