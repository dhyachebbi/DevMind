"""
Recommendation Routes
API endpoints for ML-based exercise recommendations
"""
from flask import Blueprint, request, jsonify
from ..services.recommendation_service import recommendation_service

recommendation_bp = Blueprint('recommendation', __name__)

@recommendation_bp.route('/recommend', methods=['POST'])
def get_recommendation():
    """
    Get recommended difficulty level for next exercise
    
    Request Body:
    {
        "subject": "python",
        "exercise_id": "ex_001",
        "score": 75.0,
        "time_spent_sec": 120,
        "attempts": 2
    }
    
    Response:
    {
        "recommended_difficulty": 2,
        "explanation": "You're doing well! Medium difficulty exercises...",
        "confidence": "high"
    }
    """
    try:
        data = request.json
        
        # Validate required fields
        required_fields = ['subject', 'score', 'time_spent_sec', 'attempts']
        if not all(field in data for field in required_fields):
            return jsonify({
                "error": "Missing required fields",
                "required": required_fields
            }), 400
        
        # Get recommendation
        user_data = {
            'subject': data['subject'],
            'exercise_id': data.get('exercise_id', 'unknown'),
            'score': float(data['score']),
            'time_spent_sec': int(data['time_spent_sec']),
            'attempts': int(data['attempts'])
        }
        
        difficulty = recommendation_service.predict_difficulty(user_data)
        explanation = recommendation_service.get_recommendation_explanation(difficulty)
        
        # Determine confidence based on model availability
        confidence = "high" if recommendation_service.model is not None else "low"
        
        return jsonify({
            "recommended_difficulty": difficulty,
            "explanation": explanation,
            "confidence": confidence,
            "model_status": "active" if recommendation_service.model else "fallback"
        }), 200
    
    except ValueError as e:
        return jsonify({"error": f"Invalid data format: {str(e)}"}), 400
    except Exception as e:
        return jsonify({"error": f"Recommendation failed: {str(e)}"}), 500

@recommendation_bp.route('/model/status', methods=['GET'])
def model_status():
    """Check if ML model is loaded and ready"""
    is_loaded = recommendation_service.model is not None
    return jsonify({
        "model_loaded": is_loaded,
        "model_path": recommendation_service.model_path,
        "status": "ready" if is_loaded else "using_fallback"
    }), 200
