from flask_jwt_extended import create_access_token, get_jwt_identity, jwt_required

def create_token(user_id):
    return create_access_token(identity=str(user_id))

def get_current_user_id():
    """Get the user_id from the JWT token."""
    return get_jwt_identity()  # should return an int matching user.user_id

def jwt_required_decorator(func):
    """Decorator for protecting routes (just a wrapper for readability)."""
    return jwt_required()(func)
