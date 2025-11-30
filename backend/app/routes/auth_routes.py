from flask import Blueprint, request, jsonify
from firebase_admin import auth
from app.services.db_service import db_service
import jwt
import datetime
from flask import current_app
from werkzeug.security import generate_password_hash, check_password_hash
from bson import ObjectId

auth_bp = Blueprint('auth', __name__)

@auth_bp.route('/register', methods=['POST'])
def register():
    data = request.json
    email = data.get('email')
    password = data.get('password')
    username = data.get('username')

    if not email or not password:
        return jsonify({'error': 'Email and password are required'}), 400

    users_collection = db_service.get_collection('users')
    if users_collection.find_one({'email': email}):
        return jsonify({'error': 'User already exists'}), 400

    hashed_password = generate_password_hash(password)
    new_user = {
        'email': email,
        'password': hashed_password,
        'username': username,
        'role': 'user',
        'provider': 'local',
        'created_at': datetime.datetime.utcnow(),
        'profile': {
            'name': username,
            'picture': 'https://cdn-icons-png.flaticon.com/512/149/149071.png', # Default placeholder
            'bio': 'New member'
        }
    }
    result = users_collection.insert_one(new_user)
    
    return jsonify({'message': 'User registered successfully'}), 201

@auth_bp.route('/login-local', methods=['POST'])
def login_local():
    data = request.json
    email = data.get('email')
    password = data.get('password')

    if not email or not password:
        return jsonify({'error': 'Email and password are required'}), 400

    users_collection = db_service.get_collection('users')
    user = users_collection.find_one({'email': email, 'provider': 'local'})

    if user and check_password_hash(user['password'], password):
        token_payload = {
            'uid': str(user['_id']),
            'exp': datetime.datetime.utcnow() + datetime.timedelta(days=1)
        }
        token = jwt.encode(token_payload, current_app.config['SECRET_KEY'], algorithm='HS256')
        return jsonify({'token': token}), 200
    
    return jsonify({'error': 'Invalid email or password'}), 401

@auth_bp.route('/register-firebase', methods=['POST'])
def register_firebase():
    data = request.json
    id_token = data.get('idToken')
    # Allow passing extra profile data during signup
    profile_data = data.get('profile', {})

    if not id_token:
        return jsonify({'error': 'No ID token provided'}), 400

    try:
        decoded_token = auth.verify_id_token(id_token)
        uid = decoded_token['uid']
        email = decoded_token.get('email')

        users_collection = db_service.get_collection('users')
        if users_collection.find_one({'firebase_uid': uid}):
            return jsonify({'error': 'User already registered'}), 400

        new_user = {
            'firebase_uid': uid,
            'email': email,
            'provider': 'firebase',
            'created_at': datetime.datetime.utcnow(),
            'profile': profile_data
        }
        users_collection.insert_one(new_user)

        token_payload = {
            'uid': uid,
            'exp': datetime.datetime.utcnow() + datetime.timedelta(days=1)
        }
        internal_token = jwt.encode(token_payload, current_app.config['SECRET_KEY'], algorithm='HS256')

        return jsonify({'message': 'User registered successfully', 'token': internal_token, 'uid': uid}), 201

    except Exception as e:
        return jsonify({'error': str(e)}), 401

@auth_bp.route('/login', methods=['POST'])
def login():
    data = request.json
    id_token = data.get('idToken')

    if not id_token:
        return jsonify({'error': 'No ID token provided'}), 400

    try:
        # Verify Firebase ID Token
        decoded_token = auth.verify_id_token(id_token)
        uid = decoded_token['uid']
        email = decoded_token.get('email')

        # Check if user exists in MongoDB
        users_collection = db_service.get_collection('users')
        user = users_collection.find_one({'firebase_uid': uid})
        
        if not user:
            # Fallback: Create user if not found (Auto-signup for simple login flows)
            # You can remove this block if you want strict separation
            new_user = {
                'firebase_uid': uid,
                'email': email,
                'provider': 'firebase',
                'created_at': datetime.datetime.utcnow(),
                'profile': {
                    'name': decoded_token.get('name', ''),
                    'picture': decoded_token.get('picture', '')
                }
            }
            users_collection.insert_one(new_user)

        # Generate Internal JWT
        token_payload = {
            'uid': uid,
            'exp': datetime.datetime.utcnow() + datetime.timedelta(days=1)
        }
        internal_token = jwt.encode(token_payload, current_app.config['SECRET_KEY'], algorithm='HS256')

        return jsonify({'token': internal_token, 'uid': uid}), 200

    except Exception as e:
        return jsonify({'error': str(e)}), 401
