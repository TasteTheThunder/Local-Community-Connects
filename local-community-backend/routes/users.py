from flask import Blueprint, request, jsonify
from controllers.user_controller import (
    create_user, get_user_by_email, get_user_by_id, get_users_by_community,
    update_user, change_user_role, delete_user
)
from utils.token import create_token, get_current_user_id, jwt_required_decorator
from utils.validators import is_valid_email, is_valid_password, is_valid_name

user_bp = Blueprint('user_bp', __name__)

# Assuming your single community has ID = 1
SINGLE_COMMUNITY_ID = 1

# Signup
@user_bp.route('/signup', methods=['POST'])
def signup():
    data = request.json
    email = data.get('email')
    password = data.get('password')
    username = data.get('username')

    if not is_valid_email(email):
        return jsonify({'error': 'Invalid email'}), 400
    if not is_valid_password(password):
        return jsonify({'error': 'Password must be at least 6 characters'}), 400
    if not is_valid_name(username):
        return jsonify({'error': 'Invalid username'}), 400

    if get_user_by_email(email):
        return jsonify({'error': 'Email already exists'}), 400

    # Get all users in the community
    community_users = get_users_by_community(SINGLE_COMMUNITY_ID)
    role = 'admin' if len(community_users) == 0 else 'user'

    # Pass the community_id here
    user, error = create_user(
        username=username,
        email=email,
        password=password,
        bio=data.get('bio', ''),
        phone_number=data.get('phone_number', ''),
        avatar_color=data.get('avatar_color', ''),
        role=role,
        community_id=SINGLE_COMMUNITY_ID
    )
    if error:
        return jsonify({'error': error}), 400

    access_token = create_token(user.user_id)
    return jsonify({'user': user.to_dict(), 'access_token': access_token}), 201


# Signin
@user_bp.route('/signin', methods=['POST'])
def signin():
    data = request.json
    email = data.get('email')
    password = data.get('password')

    user = get_user_by_email(email)
    if not user or not user.check_password(password):
        return jsonify({'error': 'Invalid email or password'}), 401

    access_token = create_token(user.user_id)
    return jsonify({'user': user.to_dict(), 'access_token': access_token}), 200

# Get all users (optionally by community)
@user_bp.route('/', methods=['GET'])
@jwt_required_decorator
def get_users_route():
    users = get_users_by_community()
    return jsonify([u.to_dict() for u in users]), 200

# Get single user
@user_bp.route('/<int:user_id>', methods=['GET'])
@jwt_required_decorator
def get_single_user_route(user_id):
    user = get_user_by_id(user_id)
    if not user:
        return jsonify({'error': 'User not found'}), 404
    return jsonify(user.to_dict()), 200

# Update user
@user_bp.route('/<int:user_id>', methods=['PUT'])
@jwt_required_decorator
def update_single_user_route(user_id):
    current_user_id = int(get_current_user_id())
    if current_user_id != user_id:
        return jsonify({'error': 'Unauthorized'}), 403

    data = request.json
    user = update_user(user_id, data)
    if not user:
        return jsonify({'error': 'User not found'}), 404
    return jsonify({'message': 'User updated', 'user': user.to_dict()}), 200

# Change password
@user_bp.route('/change-password', methods=['PUT'])
@jwt_required_decorator
def change_password_route():
    current_user_id = int(get_current_user_id())
    current_user = get_user_by_id(current_user_id)
    
    if not current_user:
        return jsonify({'error': 'User not found'}), 404
    
    data = request.json
    old_password = data.get('old_password')
    new_password = data.get('new_password')
    
    if not old_password or not new_password:
        return jsonify({'error': 'Old password and new password are required'}), 400
    
    # Verify old password
    if not current_user.check_password(old_password):
        return jsonify({'error': 'Current password is incorrect'}), 401
    
    # Validate new password
    if not is_valid_password(new_password):
        return jsonify({'error': 'New password must be at least 6 characters'}), 400
    
    # Update password
    current_user.set_password(new_password)
    from models import db
    db.session.commit()
    
    return jsonify({'message': 'Password changed successfully'}), 200

# Change role (admin only)
@user_bp.route('/<int:user_id>/role', methods=['PUT'])
@jwt_required_decorator
def update_role_route(user_id):
    current_user = get_user_by_id(get_current_user_id())
    data = request.json
    new_role = data.get('role')
    if new_role not in ['admin', 'user']:
        return jsonify({'error': 'Invalid role'}), 400

    user, error = change_user_role(current_user, user_id, new_role)
    if error:
        return jsonify({'error': error}), 403
    return jsonify({'message': f'{user.username} role updated to {new_role}'}), 200

# Delete user (admin only)
@user_bp.route('/<int:user_id>', methods=['DELETE'])
@jwt_required_decorator
def delete_single_user_route(user_id):
    current_user = get_user_by_id(get_current_user_id())
    success, error = delete_user(current_user, user_id)
    if error:
        return jsonify({'error': error}), 403
    return jsonify({'message': 'User deleted successfully'}), 200


# Logout route
@user_bp.route('/logout', methods=['POST'])
@jwt_required_decorator
def logout():
    """
    Log out the current user.
    Since JWT is stateless, we don't need to delete anything in the database.
    Frontend should remove the token from localStorage/cookie.
    """
    return jsonify({"message": "Successfully signed out"}), 200

