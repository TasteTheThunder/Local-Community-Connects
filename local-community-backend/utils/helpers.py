# utils/helpers.py
from models.user_model import User
from models.community_model import Community

# --- User helpers ---
def get_user_by_id(user_id):
    return User.query.get(user_id)

def get_user_by_email(email):
    return User.query.filter_by(email=email).first()

# --- Community helpers ---
def get_default_community():
    return Community.query.get(1)

