import os
import datetime
from app.services.db_service import db_service
from bson import ObjectId
import google.generativeai as genai
import logging

logger = logging.getLogger(__name__)

class ChatService:
    """Service for managing AI chat conversations and messages."""
    
    def __init__(self):
        self.chat_collection = None
        self.messages_collection = None
    
    def init_app(self):
        """Initialize collections."""
        self.chat_collection = db_service.get_collection('chats')
        self.messages_collection = db_service.get_collection('messages')
    
    def create_chat(self, uid, title=None):
        """Create a new chat session for a user."""
        chat_doc = {
            'uid': uid,
            'title': title or 'New Chat',
            'created_at': datetime.datetime.utcnow(),
            'updated_at': datetime.datetime.utcnow(),
            'message_count': 0
        }
        result = self.chat_collection.insert_one(chat_doc)
        return str(result.inserted_id)
    
    def get_user_chats(self, uid, limit=50, skip=0):
        """Get all chats for a user, sorted by most recent."""
        chats = list(
            self.chat_collection.find({'uid': uid})
            .sort('updated_at', -1)
            .skip(skip)
            .limit(limit)
        )
        return [{'_id': str(chat['_id']), **{k: v for k, v in chat.items() if k != '_id'}} for chat in chats]
    
    def get_chat(self, chat_id, uid=None):
        """Get a specific chat by ID. Optionally verify it belongs to uid."""
        try:
            chat = self.chat_collection.find_one({'_id': ObjectId(chat_id)})
            if not chat:
                return None
            if uid and chat.get('uid') != uid:
                return None  # Access denied
            chat['_id'] = str(chat['_id'])
            return chat
        except:
            return None
    
    def update_chat_title(self, chat_id, title, uid=None):
        """Update chat title. Optionally verify ownership."""
        try:
            query = {'_id': ObjectId(chat_id)}
            if uid:
                query['uid'] = uid
            
            result = self.chat_collection.update_one(
                query,
                {'$set': {'title': title, 'updated_at': datetime.datetime.utcnow()}}
            )
            return result.matched_count > 0
        except:
            return False
    
    def delete_chat(self, chat_id, uid=None):
        """Delete a chat and all its messages. Optionally verify ownership."""
        try:
            chat_query = {'_id': ObjectId(chat_id)}
            if uid:
                chat_query['uid'] = uid
            
            chat = self.chat_collection.find_one(chat_query)
            if not chat:
                return False
            
            # Delete chat
            self.chat_collection.delete_one({'_id': ObjectId(chat_id)})
            # Delete all messages in this chat
            self.messages_collection.delete_many({'chat_id': chat_id})
            return True
        except:
            return False
    
    def add_message(self, chat_id, uid, content, role='user'):
        """Add a message to a chat. role can be 'user' or 'assistant'."""
        try:
            # Verify chat exists and belongs to user
            chat = self.chat_collection.find_one({'_id': ObjectId(chat_id), 'uid': uid})
            if not chat:
                return None
            
            message_doc = {
                'chat_id': chat_id,
                'uid': uid,
                'content': content,
                'role': role,  # 'user' or 'assistant'
                'created_at': datetime.datetime.utcnow()
            }
            result = self.messages_collection.insert_one(message_doc)
            
            # Update chat: increment message count and update timestamp
            self.chat_collection.update_one(
                {'_id': ObjectId(chat_id)},
                {
                    '$inc': {'message_count': 1},
                    '$set': {'updated_at': datetime.datetime.utcnow()}
                }
            )
            
            return str(result.inserted_id)
        except:
            return None
    
    def get_chat_messages(self, chat_id, uid=None, limit=100, skip=0):
        """Get all messages in a chat, sorted by creation time."""
        # Verify access if uid provided
        if uid:
            chat = self.chat_collection.find_one({'_id': ObjectId(chat_id), 'uid': uid})
            if not chat:
                return None  # Access denied
        
        messages = list(
            self.messages_collection.find({'chat_id': chat_id})
            .sort('created_at', 1)
            .skip(skip)
            .limit(limit)
        )
        return [
            {
                '_id': str(msg['_id']),
                **{k: v for k, v in msg.items() if k != '_id'}
            }
            for msg in messages
        ]
    
    def generate_response(self, user_message, chat_history=None):
        """
        Generate an AI response using Google Gemini API (gemini-1.5-flash).
        """
        try:
            from flask import current_app
            api_key = current_app.config.get('GEMINI_API_KEY')

            if not api_key:
                return "Error: GEMINI_API_KEY not found in configuration."

            genai.configure(api_key=api_key)

            # System prompt - optimized for clear, concise responses
            system_prompt = (
                "You are a concise coding tutor. "
                "Provide clear, brief answers with practical code examples. "
                "Focus on the essential information. "
                "Keep explanations short and to the point. "
                "Use the user's language (French or English) based on their question."
            )

            # Try a list of models in order (using models available for this API key)
            candidate_models = [
                'gemini-2.0-flash',
                'gemini-2.5-flash',
                'gemini-2.0-flash-exp',
                'models/gemini-2.0-flash',
                'models/gemini-2.5-flash',
            ]

            for model_name in candidate_models:
                try:
                    logger.info(f"Attempting to use model: {model_name}")
                    model = genai.GenerativeModel(model_name, system_instruction=system_prompt)
                    
                    # Construct prompt with history
                    full_prompt = ""
                    if chat_history:
                        for msg in chat_history[-5:]:
                            role = "User" if msg.get('role') == 'user' else "Model"
                            full_prompt += f"{role}: {msg.get('content')}\n"
                    
                    full_prompt += f"User: {user_message}\nModel:"

                    response = model.generate_content(full_prompt)
                    return response.text
                except Exception as e:
                    print(f"Failed with model {model_name}: {e}")
                    continue
            
            # If we get here, all models failed. List available models.
            print("All models failed. Listing available models:")
            try:
                for m in genai.list_models():
                    if 'generateContent' in m.supported_generation_methods:
                        print(f"- {m.name}")
            except Exception as e:
                print(f"Could not list models: {e}")

            return "I'm having trouble connecting to the AI. Please check the server logs for available models."

        except Exception as e:
            print(f"Error calling Gemini API: {e}")
            return "I'm having trouble connecting to my brain right now. Please try again later."

    def generate_code_output(self, code, language):
        """
        Generate a predicted output for the given code using LLM.
        """
        try:
            from flask import current_app
            api_key = current_app.config.get('GEMINI_API_KEY')
            
            if not api_key:
                return "Error: GEMINI_API_KEY not found."

            genai.configure(api_key=api_key)
            model = genai.GenerativeModel('gemini-2.0-flash')

            prompt = (
                f"You are a code execution engine. "
                f"Predict the output of the following {language} code. "
                f"Do not explain the code, just show the output. "
                f"If there is an error, show the error message. "
                f"Code:\n```\n{code}\n```\n"
                f"Output:"
            )

            response = model.generate_content(prompt)
            
            # Clean up response
            text = response.text
            if "```" in text:
                parts = text.split("```")
                if len(parts) >= 3:
                    return parts[1].strip()
                else:
                    return text.replace("```", "").strip()
            return text.strip()

        except Exception as e:
            return f"Error executing code: {str(e)}"

chat_service = ChatService()
