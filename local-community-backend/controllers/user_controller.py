from models import db
from models.user_model import User
from utils.hash import hash_password, verify_password
from utils.validators import is_valid_email, is_valid_password, is_valid_name

# --- Create a new user ---
def create_user(username, email, password, bio, phone_number, avatar_color, community_id, role='user'):
    # Validate inputs
    if not is_valid_name(username):
        return None, 'Invalid username'
    if not is_valid_email(email):
        return None, 'Invalid email'
    if not is_valid_password(password):
        return None, 'Password must be at least 6 characters'

    hashed = hash_password(password)
    user = User(
        username=username,
        email=email,
        password=hashed,
        bio=bio,
        phone_number=phone_number,
        avatar_color=avatar_color,
        role=role,
        community_id=1
    )
    db.session.add(user)
    db.session.commit() 
    return user, None

# --- Fetch a user by email ---
def get_user_by_email(email):
    return User.query.filter_by(email=email).first()

# --- Fetch a user by ID ---
def get_user_by_id(user_id):
    return User.query.get(user_id)

# --- Fetch all users (optionally by community) ---
def get_users_by_community(community_id=1):
    return User.query.filter_by(community_id=community_id).all()

# --- Update user info ---
def update_user(user_id, data):
    user = get_user_by_id(user_id)
    if not user:
        return None

    if 'username' in data and is_valid_name(data['username']):
        user.username = data['username']

    if 'email' in data and is_valid_email(data['email']):
        existing = get_user_by_email(data['email'])
        if existing and existing.user_id != user_id:
            return None  # email already taken
        user.email = data['email']

    user.bio = data.get('bio', user.bio)
    user.phone_number = data.get('phone_number', user.phone_number)
    user.avatar_color = data.get('avatar_color', user.avatar_color)

    db.session.commit()
    return user

# --- Verify user password ---
def verify_user_password(user, password):
    return verify_password(user.password, password)

# --- Change user role (admin only) ---
def change_user_role(admin_user, target_user_id, new_role):
    if admin_user.role != 'admin':
        return None, 'Unauthorized: Only admin can change roles'
    target_user = get_user_by_id(target_user_id)
    if not target_user:
        return None, 'User not found'
    target_user.role = new_role
    db.session.commit()
    return target_user, None

# --- Delete a user (admin only) ---
def delete_user(admin_user, target_user_id):
    if admin_user.role != 'admin':
        return False, 'Unauthorized: Only admin can delete users'
    target_user = get_user_by_id(target_user_id)
    if not target_user:
        return False, 'User not found'
    db.session.delete(target_user)
    db.session.commit()
    return True, None
