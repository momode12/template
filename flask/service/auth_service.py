from models.user_models import User
from service.user_service import UserService
from typing import Optional
import re

class AuthService:
    """Service pour gérer l'authentification"""

    @staticmethod
    def validate_email(email: str) -> bool:
        """Valider le format de l'email"""
        pattern = r'^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'
        return re.match(pattern, email) is not None

    @staticmethod
    def validate_password(password: str) -> tuple[bool, str]:
        """Valider le mot de passe"""
        if len(password) < 6:
            return False, "Le mot de passe doit contenir au moins 6 caractères"
        return True, ""

    @staticmethod
    def register(email: str, password: str) -> User:
        """Inscrire un nouveau utilisateur"""
        # Validation de l'email
        if not AuthService.validate_email(email):
            raise ValueError("Format d'email invalide")
        
        # Validation du mot de passe
        is_valid, message = AuthService.validate_password(password)
        if not is_valid:
            raise ValueError(message)
        
        # Vérifier si l'email existe déjà
        existing_user = UserService.get_user_by_email(email)
        if existing_user:
            raise ValueError("Un utilisateur avec cet email existe déjà")
        
        # Créer l'utilisateur
        user = UserService.create_user(email=email, password=password)
        return user

    @staticmethod
    def login(email: str, password: str) -> User:
        """Authentifier un utilisateur"""
        user = UserService.get_user_by_email(email)
        
        if not user:
            raise ValueError("Email ou mot de passe incorrect")
        
        if not user.check_password(password):
            raise ValueError("Email ou mot de passe incorrect")
        
        return user

    @staticmethod
    def get_user_from_token(user_id: int) -> Optional[User]:
        """Récupérer un utilisateur à partir de son ID (depuis le token JWT)"""
        return UserService.get_user_by_id(user_id)