from flask import Flask
from flask_cors import CORS
from config import Config
from app.services.db_service import db_service
from app.services.chat_service import chat_service
from app.utils.firebase_conf import initialize_firebase

def create_app(config_class=Config):
    app = Flask(__name__)
    app.config.from_object(config_class)

    # Initialize extensions
    CORS(app)
    db_service.init_app(app)
    
    with app.app_context():
        initialize_firebase()
        chat_service.init_app()

        # Register Blueprints
        from app.routes.auth_routes import auth_bp
        from app.routes.user_routes import user_bp
        from app.routes.tutor_routes import tutor_bp
        from app.routes.chat_routes import chat_bp
        from app.routes.code_routes import code_bp
        from app.routes.onboarding_routes import onboarding_bp
        from app.routes.recommendation_routes import recommendation_bp

        app.register_blueprint(auth_bp, url_prefix='/api/auth')
        app.register_blueprint(user_bp, url_prefix='/api/user')
        app.register_blueprint(tutor_bp, url_prefix='/api/tutor')
        app.register_blueprint(chat_bp, url_prefix='/api/chat')
        app.register_blueprint(code_bp, url_prefix='/api/code')
        app.register_blueprint(onboarding_bp, url_prefix='/api/onboarding')
        app.register_blueprint(recommendation_bp, url_prefix='/api/recommendation')


        # Compatibility alias: allow older clients to call /api/user/chat/send
        # This points the legacy path to the same handler used by /api/chat/send
        from app.routes.chat_routes import send_single
        app.add_url_rule('/api/user/chat/send', endpoint='chat_send_alias', view_func=send_single, methods=['POST'])

        @app.route('/')
        def index():
            return "SmartTutor Backend is Running!", 200

    return app
