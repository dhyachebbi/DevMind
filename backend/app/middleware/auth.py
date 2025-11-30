from functools import wraps
from flask import request, jsonify, current_app, g
import jwt
from app.services.db_service import db_service
from bson import ObjectId


def token_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None

        # Try Authorization header first (Bearer <token>)
        auth_header = request.headers.get('Authorization')
        if auth_header and auth_header.startswith('Bearer '):
            token = auth_header.split(' ', 1)[1]

        # Fallbacks
        if not token:
            token = request.headers.get('x-access-token') or request.args.get('token')

        if not token:
            return jsonify({'error': 'Token is missing'}), 401

        try:
            payload = jwt.decode(token, current_app.config['SECRET_KEY'], algorithms=['HS256'])
            # Fetch user from DB to get current role
            users_collection = db_service.get_collection('users')
            try:
                user = users_collection.find_one({'_id': ObjectId(payload.get('uid'))})
            except:
                user = users_collection.find_one({'firebase_uid': payload.get('uid')})
            
            if not user:
                return jsonify({'error': 'User not found'}), 401
            
            # store payload and user in flask.g for route handlers to use
            g.current_user = {**payload, 'role': user.get('role', 'user')}
        except jwt.ExpiredSignatureError:
            return jsonify({'error': 'Token expired'}), 401
        except Exception as e:
            return jsonify({'error': 'Token is invalid', 'details': str(e)}), 401

        return f(*args, **kwargs)

    return decorated


def admin_required(f):
    @wraps(f)
    def decorated(*args, **kwargs):
        token = None

        # Try Authorization header first (Bearer <token>)
        auth_header = request.headers.get('Authorization')
        if auth_header and auth_header.startswith('Bearer '):
            token = auth_header.split(' ', 1)[1]

        # Fallbacks
        if not token:
            token = request.headers.get('x-access-token') or request.args.get('token')

        if not token:
            return jsonify({'error': 'Token is missing'}), 401

        try:
            payload = jwt.decode(token, current_app.config['SECRET_KEY'], algorithms=['HS256'])
            # Fetch user from DB to get current role
            users_collection = db_service.get_collection('users')
            try:
                user = users_collection.find_one({'_id': ObjectId(payload.get('uid'))})
            except:
                user = users_collection.find_one({'firebase_uid': payload.get('uid')})
            
            if not user:
                return jsonify({'error': 'User not found'}), 401
            
            # Check if user is admin
            if user.get('role') != 'admin':
                return jsonify({'error': 'Admin access required'}), 403
            
            # store payload and user in flask.g for route handlers to use
            g.current_user = {**payload, 'role': user.get('role')}
        except jwt.ExpiredSignatureError:
            return jsonify({'error': 'Token expired'}), 401
        except Exception as e:
            return jsonify({'error': 'Token is invalid', 'details': str(e)}), 401

        return f(*args, **kwargs)

    return decorated
