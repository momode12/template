from flask import Blueprint, jsonify, request
from flask_jwt_extended import create_access_token, jwt_required, get_jwt_identity
from service.auth_service import AuthService
from models.user_models import User

auth_bp = Blueprint('auth', __name__, url_prefix='/api/auth')

# Handler OPTIONS pour CORS
@auth_bp.route('/register', methods=['OPTIONS'])
@auth_bp.route('/login', methods=['OPTIONS'])
@auth_bp.route('/logout', methods=['OPTIONS'])
@auth_bp.route('/me', methods=['OPTIONS'])
def handle_options():
    """Gérer les requêtes OPTIONS pour CORS"""
    return '', 204

@auth_bp.route('/register', methods=['POST'])
def register():
    """Inscription d'un nouvel utilisateur"""
    try:
        data = request.get_json()
        
        # Validation des données
        if not data:
            return jsonify({
                "message": "Aucune donnée fournie"
            }), 400
            
        email = data.get('email', '').strip()
        password = data.get('password', '')
        
        if not email or not password:
            return jsonify({
                "message": "Email et mot de passe requis"
            }), 400
        
        # Créer l'utilisateur
        user = AuthService.register(email=email, password=password)
        
        # ✅ SOLUTION: Convertir user.id en string pour JWT
        access_token = create_access_token(identity=str(user.id))
        
        print(f"✅ Inscription réussie - User ID: {user.id} (converti en string pour JWT)")
        
        return jsonify({
            "access_token": access_token,
            "user": user.to_dict()
        }), 201
    
    except ValueError as e:
        return jsonify({
            "message": str(e)
        }), 400
    
    except Exception as e:
        print(f"❌ Erreur lors de l'inscription: {e}")
        return jsonify({
            "message": "Erreur lors de l'inscription"
        }), 500


@auth_bp.route('/login', methods=['POST'])
def login():
    """Connexion d'un utilisateur"""
    try:
        data = request.get_json()
        
        # Validation des données
        if not data:
            return jsonify({
                "message": "Aucune donnée fournie"
            }), 400
            
        email = data.get('email', '').strip()
        password = data.get('password', '')
        
        if not email or not password:
            return jsonify({
                "message": "Email et mot de passe requis"
            }), 400
        
        # Authentifier
        user = AuthService.login(email=email, password=password)
        
        # ✅ SOLUTION: Convertir user.id en string pour JWT
        access_token = create_access_token(identity=str(user.id))
        
        print(f"✅ Login réussi - User ID: {user.id} (converti en string pour JWT)")
        
        return jsonify({
            "access_token": access_token,
            "user": user.to_dict()
        }), 200
    
    except ValueError as e:
        return jsonify({
            "message": str(e)
        }), 401
    
    except Exception as e:
        print(f"❌ Erreur lors de la connexion: {e}")
        return jsonify({
            "message": "Erreur lors de la connexion"
        }), 500


@auth_bp.route('/me', methods=['GET'])
@jwt_required()
def get_current_user():
    """Récupérer l'utilisateur connecté"""
    try:
        # ✅ SOLUTION: Récupérer l'identity (string) et le reconvertir en int
        user_id_str = get_jwt_identity()
        user_id = int(user_id_str)  # Reconvertir en int pour la DB
        
        print(f"🔍 GET /me - User ID: {user_id} (converti de '{user_id_str}')")
        
        user = User.query.get(user_id)
        
        if not user:
            return jsonify({
                "message": "Utilisateur non trouvé"
            }), 404
        
        return jsonify(user.to_dict()), 200
    
    except ValueError:
        return jsonify({
            "message": "ID utilisateur invalide dans le token"
        }), 400
    
    except Exception as e:
        print(f"❌ Erreur lors de la récupération du profil: {e}")
        return jsonify({
            "message": "Erreur lors de la récupération du profil"
        }), 500


@auth_bp.route('/logout', methods=['POST'])
@jwt_required()
def logout():
    """Déconnexion (côté client uniquement)"""
    return jsonify({
        "message": "Déconnexion réussie"
    }), 200