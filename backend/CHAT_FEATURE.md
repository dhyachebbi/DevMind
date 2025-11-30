# AI Chat Feature Documentation

## Overview
The AI Chat feature allows users to create chat sessions and interact with an AI assistant for coding help and tutorials.

## Files Created

### 1. Backend Service: `backend/app/services/chat_service.py`
Handles all chat and message operations:
- **create_chat()** - Create new chat session
- **get_user_chats()** - Retrieve all chats for a user
- **get_chat()** - Get specific chat with access control
- **update_chat_title()** - Rename chat session
- **delete_chat()** - Delete chat and all messages
- **add_message()** - Add user or assistant message
- **get_chat_messages()** - Retrieve chat messages
- **generate_response()** - Generate AI responses (mock implementation)

### 2. Backend Routes: `backend/app/routes/chat_routes.py`
REST API endpoints for chat functionality:

#### Chat Management
```
POST   /api/chat                    - Create new chat
GET    /api/chat                    - List user's chats
GET    /api/chat/<chat_id>          - Get chat with messages
PUT    /api/chat/<chat_id>          - Update chat title
DELETE /api/chat/<chat_id>          - Delete chat
```

#### Messages
```
GET    /api/chat/<chat_id>/messages - Get all messages in chat
POST   /api/chat/<chat_id>/messages - Send message & get AI response
```

All endpoints require JWT token (Bearer token in Authorization header).

## Database Collections

### chats
```json
{
  "_id": ObjectId,
  "uid": "user_id",
  "title": "Chat Title",
  "created_at": ISODate,
  "updated_at": ISODate,
  "message_count": 0
}
```

### messages
```json
{
  "_id": ObjectId,
  "chat_id": "chat_id",
  "uid": "user_id",
  "content": "message text",
  "role": "user|assistant",
  "created_at": ISODate
}
```

## API Usage Examples

### 1. Create Chat
```bash
curl -X POST http://localhost:5000/api/chat \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"title": "Python Basics"}'
```

### 2. Send Message
```bash
curl -X POST http://localhost:5000/api/chat/<chat_id>/messages \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"content": "How do I write a for loop in Python?"}'
```

Response:
```json
{
  "message": "Message sent successfully",
  "user_message": {
    "_id": "...",
    "content": "How do I write a for loop in Python?",
    "role": "user"
  },
  "ai_response": {
    "_id": "...",
    "content": "Python is a great language to start with! What would you like to know?",
    "role": "assistant"
  }
}
```

### 3. Get Chat History
```bash
curl -X GET http://localhost:5000/api/chat/<chat_id> \
  -H "Authorization: Bearer <token>"
```

### 4. List All Chats
```bash
curl -X GET "http://localhost:5000/api/chat?limit=50&skip=0" \
  -H "Authorization: Bearer <token>"
```

### 5. Update Chat Title
```bash
curl -X PUT http://localhost:5000/api/chat/<chat_id> \
  -H "Authorization: Bearer <token>" \
  -H "Content-Type: application/json" \
  -d '{"title": "Advanced Python"}'
```

### 6. Delete Chat
```bash
curl -X DELETE http://localhost:5000/api/chat/<chat_id> \
  -H "Authorization: Bearer <token>"
```

## Features

✓ Create multiple chat sessions
✓ Send messages and receive AI responses
✓ Full chat history with timestamps
✓ Edit chat titles
✓ Delete chats (cascades to messages)
✓ User access control (users only see their chats)
✓ Pagination support for lists
✓ Mock AI responses (ready for real LLM integration)

## Next Steps / Improvements

1. **Real AI Integration**
   - Replace `generate_response()` with actual LLM calls (OpenAI, Gemini, etc.)
   - Add context from chat history to improve responses
   - Add custom system prompts for coding assistance

2. **Frontend Integration**
   - Create React/React Native components for chat UI
   - Implement real-time messaging with WebSockets
   - Add message loading states and error handling

3. **Advanced Features**
   - Code execution in responses
   - Syntax highlighting
   - Message editing/deletion
   - User feedback on AI responses
   - Chat templates/categories

## File Modifications

Updated `backend/app/__init__.py`:
- Imported `chat_service` and `chat_bp`
- Added `chat_service.init_app()` initialization
- Registered chat blueprint at `/api/chat`
