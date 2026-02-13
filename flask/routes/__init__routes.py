from flask import Flask
from .auth_routes import auth_bp
from .user_routes import user_bp

def create_routes(app: Flask):
    """Enregistrer tous les blueprints"""
    app.register_blueprint(auth_bp)
    app.register_blueprint(user_bp)