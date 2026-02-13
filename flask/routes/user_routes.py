from flask import Blueprint, jsonify, request
from flask_jwt_extended import jwt_required, get_jwt_identity
from service.user_service import UserService

user_bp = Blueprint('users', __name__, url_prefix='/api/users')

# Handler OPTIONS pour CORS
@user_bp.route('', methods=['OPTIONS'])
@user_bp.route('/<int:user_id>', methods=['OPTIONS'])
@user_bp.route('/stats', methods=['OPTIONS'])
def handle_options(user_id=None):
    """Gérer les requêtes OPTIONS pour CORS"""
    return '', 204

@user_bp.route('', methods=['GET'])
@jwt_required()
def get_users():
    """Récupérer la liste de tous les utilisateurs"""
    try:
        # ✅ SOLUTION: Récupérer l'identity (string) et le reconvertir en int
        user_id_str = get_jwt_identity()
        current_user_id = int(user_id_str)
        
        print(f"✅ GET /api/users - Authentifié: User ID {current_user_id}")
        
        users = UserService.get_all_users()
        users_data = [user.to_dict() for user in users]
        
        return jsonify(users_data), 200
    
    except ValueError:
        return jsonify({
            "message": "ID utilisateur invalide dans le token"
        }), 400
    
    except Exception as e:
        print(f"❌ Erreur lors de la récupération des utilisateurs: {e}")
        return jsonify({
            "message": "Erreur lors de la récupération des utilisateurs"
        }), 500


@user_bp.route('/<int:user_id>', methods=['GET'])
@jwt_required()
def get_user(user_id):
    """Récupérer un utilisateur par son ID"""
    try:
        # ✅ Convertir l'identity en int
        current_user_id = int(get_jwt_identity())
        
        user = UserService.get_user_by_id(user_id)
        
        if not user:
            return jsonify({
                "message": "Utilisateur non trouvé"
            }), 404
        
        return jsonify(user.to_dict()), 200
    
    except Exception as e:
        print(f"❌ Erreur lors de la récupération de l'utilisateur: {e}")
        return jsonify({
            "message": "Erreur lors de la récupération de l'utilisateur"
        }), 500


@user_bp.route('/<int:user_id>', methods=['PUT'])
@jwt_required()
def update_user(user_id):
    """Mettre à jour un utilisateur"""
    try:
        # ✅ Convertir l'identity en int
        current_user_id = int(get_jwt_identity())
        
        # Vérifier que l'utilisateur modifie son propre profil
        if current_user_id != user_id:
            return jsonify({
                "message": "Vous n'êtes pas autorisé à modifier cet utilisateur"
            }), 403
        
        data = request.get_json()
        
        if not data:
            return jsonify({
                "message": "Aucune donnée fournie"
            }), 400
        
        user = UserService.update_user(user_id, **data)
        
        if not user:
            return jsonify({
                "message": "Utilisateur non trouvé"
            }), 404
        
        return jsonify({
            "message": "Utilisateur mis à jour avec succès",
            "user": user.to_dict()
        }), 200
    
    except ValueError as e:
        return jsonify({
            "message": str(e)
        }), 400
    
    except Exception as e:
        print(f"❌ Erreur lors de la mise à jour de l'utilisateur: {e}")
        return jsonify({
            "message": "Erreur lors de la mise à jour de l'utilisateur"
        }), 500


@user_bp.route('/<int:user_id>', methods=['DELETE'])
@jwt_required()
def delete_user(user_id):
    """Supprimer un utilisateur"""
    try:
        # ✅ Convertir l'identity en int
        current_user_id = int(get_jwt_identity())
        
        # Vérifier que l'utilisateur supprime son propre compte
        if current_user_id != user_id:
            return jsonify({
                "message": "Vous n'êtes pas autorisé à supprimer cet utilisateur"
            }), 403
        
        success = UserService.delete_user(user_id)
        
        if not success:
            return jsonify({
                "message": "Utilisateur non trouvé"
            }), 404
        
        return jsonify({
            "message": "Utilisateur supprimé avec succès"
        }), 200
    
    except Exception as e:
        print(f"❌ Erreur lors de la suppression de l'utilisateur: {e}")
        return jsonify({
            "message": "Erreur lors de la suppression de l'utilisateur"
        }), 500


@user_bp.route('/stats', methods=['GET'])
@jwt_required()
def get_stats():
    """Récupérer les statistiques des utilisateurs"""
    try:
        # ✅ Convertir l'identity en int
        current_user_id = int(get_jwt_identity())
        
        stats = UserService.get_user_stats()
        return jsonify(stats), 200
    
    except Exception as e:
        print(f"❌ Erreur lors de la récupération des statistiques: {e}")
        return jsonify({
            "message": "Erreur lors de la récupération des statistiques"
        }), 500