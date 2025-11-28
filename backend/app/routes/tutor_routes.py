from flask import Blueprint, jsonify, request
from app.services.ai_service import ai_service
# from app.middleware.auth import token_required # Assuming we implement a middleware later

tutor_bp = Blueprint('tutor', __name__)

@tutor_bp.route('/recommendations', methods=['POST'])
# @token_required
def get_recommendations():
    data = request.json
    user_features = data.get('features') # Expecting a list of numerical features

    if not user_features:
        return jsonify({'error': 'Features are required'}), 400

    recommendations = ai_service.get_recommendations(user_features)
    
    # In a real app, you would fetch the actual content based on these indices
    return jsonify({'recommended_indices': recommendations}), 200
