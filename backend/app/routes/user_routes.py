from flask import Blueprint, jsonify, request
from app.services.db_service import db_service
from bson import ObjectId

user_bp = Blueprint('user', __name__)

@user_bp.route('/<uid>', methods=['GET'])
def get_user(uid):
    users_collection = db_service.get_collection('users')
    
    # Try finding by firebase_uid first
    user = users_collection.find_one({'firebase_uid': uid}, {'_id': 0})
    
    # If not found, try finding by MongoDB _id (local user)
    if not user:
        try:
            user = users_collection.find_one({'_id': ObjectId(uid)})
            if user:
                user['_id'] = str(user['_id']) # Convert ObjectId to string for JSON serialization
                if 'password' in user:
                    del user['password'] # Don't return password hash
        except:
            pass # Invalid ObjectId format

    if user:
        return jsonify(user), 200
    return jsonify({'error': 'User not found'}), 404

@user_bp.route('/<uid>', methods=['PUT'])
def update_user(uid):
    data = request.json
    users_collection = db_service.get_collection('users')
    
    # Prevent updating sensitive fields directly via this route if needed
    # for now, we allow it but you might want to block 'password', 'email', etc.
    if '_id' in data:
        del data['_id']
    
    # Try update by firebase_uid
    result = users_collection.update_one(
        {'firebase_uid': uid},
        {'$set': data}
    )

    # If no match, try update by MongoDB _id
    if result.matched_count == 0:
        try:
            result = users_collection.update_one(
                {'_id': ObjectId(uid)},
                {'$set': data}
            )
        except:
            pass

    if result.matched_count > 0:
        return jsonify({'message': 'User updated successfully'}), 200
    return jsonify({'message': 'No changes made or user not found'}), 400

@user_bp.route('/<uid>', methods=['DELETE'])
def delete_user(uid):
    users_collection = db_service.get_collection('users')
    
    # Try delete by firebase_uid
    result = users_collection.delete_one({'firebase_uid': uid})
    
    # If no match, try delete by MongoDB _id
    if result.deleted_count == 0:
        try:
            result = users_collection.delete_one({'_id': ObjectId(uid)})
        except:
            pass

    if result.deleted_count > 0:
        return jsonify({'message': 'User deleted successfully'}), 200
    return jsonify({'error': 'User not found'}), 404

# --- Specific Profile Routes ---

@user_bp.route('/<uid>/profile', methods=['GET'])
def get_user_profile(uid):
    users_collection = db_service.get_collection('users')
    user = users_collection.find_one({'firebase_uid': uid}, {'profile': 1, '_id': 0})
    
    if not user:
        try:
            user = users_collection.find_one({'_id': ObjectId(uid)}, {'profile': 1, '_id': 0})
        except:
            pass
            
    if user and 'profile' in user:
        return jsonify(user['profile']), 200
    elif user:
        return jsonify({}), 200 # User exists but no profile data
        
    return jsonify({'error': 'User not found'}), 404

@user_bp.route('/<uid>/profile', methods=['PUT'])
def update_user_profile(uid):
    data = request.json
    users_collection = db_service.get_collection('users')
    
    # Construct dot notation update to only target profile fields
    # e.g. {'bio': 'Hi'} -> {'profile.bio': 'Hi'}
    update_data = {f'profile.{k}': v for k, v in data.items()}
    
    if not update_data:
        return jsonify({'message': 'No profile data provided'}), 400

    # Try update by firebase_uid
    result = users_collection.update_one(
        {'firebase_uid': uid},
        {'$set': update_data}
    )

    # If no match, try update by MongoDB _id
    if result.matched_count == 0:
        try:
            result = users_collection.update_one(
                {'_id': ObjectId(uid)},
                {'$set': update_data}
            )
        except:
            pass

    if result.matched_count > 0:
        return jsonify({'message': 'Profile updated successfully'}), 200
    return jsonify({'message': 'User not found'}), 404
