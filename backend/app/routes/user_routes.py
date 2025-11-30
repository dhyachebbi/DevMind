from flask import Blueprint, jsonify, request, g
from app.services.db_service import db_service
from bson import ObjectId
from app.middleware.auth import token_required, admin_required

user_bp = Blueprint('user', __name__)

@user_bp.route('/<uid>', methods=['GET'])
@token_required
def get_user(uid):
    # Users can only view their own profile unless they're admin
    if g.current_user['role'] != 'admin' and g.current_user.get('uid') != uid:
        return jsonify({'error': 'Access denied.'}), 403
    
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
@token_required
def update_user(uid):
    # Users can only update their own profile unless they're admin
    if g.current_user['role'] != 'admin' and g.current_user.get('uid') != uid:
        return jsonify({'error': 'Access denied. You can only update your own profile.'}), 403
    
    data = request.json
    users_collection = db_service.get_collection('users')
    
    # Prevent updating sensitive fields directly via this route if needed
    # for now, we allow it but you might want to block 'password', 'email', etc.
    if '_id' in data:
        del data['_id']
    
    # Regular users cannot update role
    if g.current_user['role'] != 'admin' and 'role' in data:
        del data['role']
    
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
@admin_required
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
@token_required
def get_user_profile(uid):
    # Users can only view their own profile unless they're admin
    if g.current_user['role'] != 'admin' and g.current_user.get('uid') != uid:
        return jsonify({'error': 'Access denied. You can only view your own profile.'}), 403
    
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
@token_required
def update_user_profile(uid):
    # Users can only update their own profile unless they're admin
    if g.current_user['role'] != 'admin' and g.current_user.get('uid') != uid:
        return jsonify({'error': 'Access denied. You can only update your own profile.'}), 403
    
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
