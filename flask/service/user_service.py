from models.user_models import User
from extensions import db
from typing import List, Optional
from datetime import datetime, timedelta

class UserService:
    """Service pour gérer les opérations sur les utilisateurs"""

    @staticmethod
    def get_all_users() -> List[User]:
        """Récupérer tous les utilisateurs"""
        return User.query.order_by(User.created_at.desc()).all()

    @staticmethod
    def get_user_by_id(user_id: int) -> Optional[User]:
        """Récupérer un utilisateur par son ID"""
        return User.query.get(user_id)

    @staticmethod
    def get_user_by_email(email: str) -> Optional[User]:
        """Récupérer un utilisateur par son email"""
        return User.query.filter_by(email=email).first()

    @staticmethod
    def create_user(email: str, password: str) -> User:
        """Créer un nouveau utilisateur"""
        user = User(email=email)
        user.set_password(password)
        db.session.add(user)
        db.session.commit()
        return user

    @staticmethod
    def update_user(user_id: int, **kwargs) -> Optional[User]:
        """Mettre à jour un utilisateur"""
        user = User.query.get(user_id)
        if not user:
            return None

        # Mettre à jour les champs autorisés
        if 'email' in kwargs:
            # Vérifier que l'email n'est pas déjà utilisé
            existing = User.query.filter_by(email=kwargs['email']).first()
            if existing and existing.id != user_id:
                raise ValueError("Cet email est déjà utilisé")
            user.email = kwargs['email']
            
        if 'password' in kwargs:
            user.set_password(kwargs['password'])

        user.updated_at = datetime.utcnow()
        db.session.commit()
        return user

    @staticmethod
    def delete_user(user_id: int) -> bool:
        """Supprimer un utilisateur"""
        user = User.query.get(user_id)
        if not user:
            return False

        db.session.delete(user)
        db.session.commit()
        return True

    @staticmethod
    def count_users() -> int:
        """Compter le nombre total d'utilisateurs"""
        return User.query.count()

    @staticmethod
    def count_new_users(days: int = 7) -> int:
        """Compter les nouveaux utilisateurs sur les N derniers jours"""
        since = datetime.utcnow() - timedelta(days=days)
        return User.query.filter(User.created_at >= since).count()

    @staticmethod
    def get_user_stats() -> dict:
        """Récupérer les statistiques des utilisateurs"""
        total = UserService.count_users()
        new_7days = UserService.count_new_users(7)
        
        return {
            "total_users": total,
            "active_users": total,  # Pour l'instant, tous sont actifs
            "new_users_7days": new_7days
        }