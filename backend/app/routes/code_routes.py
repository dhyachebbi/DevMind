from flask import Blueprint, jsonify, request, g
from app.services.chat_service import chat_service
from app.middleware.auth import token_required

code_bp = Blueprint('code', __name__)

@code_bp.route('/execute', methods=['POST'])
@token_required
def execute_code():
    """Execute code (simulated via LLM)."""
    data = request.json or {}
    code = data.get('code', '').strip()
    language = data.get('language', 'python').lower()

    if not code:
        return jsonify({'error': 'Code is required'}), 400

    output = chat_service.generate_code_output(code, language)

    return jsonify({'output': output}), 200
