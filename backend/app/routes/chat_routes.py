from flask import Blueprint, jsonify, request, g
from app.services.chat_service import chat_service
from app.middleware.auth import token_required

chat_bp = Blueprint('chat', __name__)

@chat_bp.route('', methods=['POST'])
@token_required
def create_chat():
    """Create a new chat session."""
    data = request.json or {}
    title = data.get('title', 'New Chat')
    
    uid = g.current_user.get('uid')
    chat_id = chat_service.create_chat(uid, title)
    
    if chat_id:
        return jsonify({'message': 'Chat created successfully', 'chat_id': chat_id}), 201
    return jsonify({'error': 'Failed to create chat'}), 500

@chat_bp.route('', methods=['GET'])
@token_required
def get_chats():
    """Get all chats for the current user."""
    uid = g.current_user.get('uid')
    limit = request.args.get('limit', 50, type=int)
    skip = request.args.get('skip', 0, type=int)
    
    chats = chat_service.get_user_chats(uid, limit, skip)
    return jsonify({'chats': chats}), 200

@chat_bp.route('/<chat_id>/messages', methods=['GET'])
@token_required
def get_messages(chat_id):
    """Get all messages in a chat."""
    uid = g.current_user.get('uid')
    limit = request.args.get('limit', 100, type=int)
    skip = request.args.get('skip', 0, type=int)
    
    messages = chat_service.get_chat_messages(chat_id, uid, limit, skip)
    if messages is None:
        return jsonify({'error': 'Chat not found or access denied'}), 404
    
    return jsonify({'messages': messages}), 200

@chat_bp.route('/send', methods=['POST'])
@token_required
def send_single():
    """Simplified single route to send a message."""
    data = request.json or {}
    uid = g.current_user.get('uid')

    chat_id = data.get('chat_id')
    if not chat_id:
        title = data.get('title', 'New Chat')
        chat_id = chat_service.create_chat(uid, title)
        if not chat_id:
            return jsonify({'error': 'Failed to create chat'}), 500

    content = (data.get('content') or '').strip()
    if not content:
        return jsonify({'error': 'Message content is required'}), 400

    # Add user message
    user_msg_id = chat_service.add_message(chat_id, uid, content, 'user')
    if not user_msg_id:
        return jsonify({'error': 'Chat not found or access denied'}), 404

    # Get context
    messages = chat_service.get_chat_messages(chat_id, uid, limit=10)

    # Generate AI response
    ai_response = chat_service.generate_response(content, messages)
    ai_msg_id = chat_service.add_message(chat_id, uid, ai_response, 'assistant')

    return jsonify({
        'chat_id': chat_id,
        'user_message': {'_id': user_msg_id, 'content': content, 'role': 'user'},
        'ai_response': {'_id': ai_msg_id, 'content': ai_response, 'role': 'assistant'}
    }), 200
