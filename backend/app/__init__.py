from flask import Flask
from flask_cors import CORS
from config import Config
from app.services.db_service import db_service
from app.utils.firebase_conf import initialize_firebase

def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    # Initialize extensions
    CORS(app)
    db_service.init_app(app)
    
    with app.app_context():
        initialize_firebase()

        # Register Blueprints
        from app.routes.auth_routes import auth_bp
        from app.routes.tutor_routes import tutor_bp
        from app.routes.user_routes import user_bp

        app.register_blueprint(auth_bp, url_prefix='/api/auth')
        app.register_blueprint(tutor_bp, url_prefix='/api/tutor')
        app.register_blueprint(user_bp, url_prefix='/api/user')

        @app.route('/')
        def index():
            return "SmartTutor Backend is Running!", 200

    return app
