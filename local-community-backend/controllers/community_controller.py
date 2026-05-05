from models import db
from models.community_model import Community
from models.user_model import User

# --- Get community info ---
def get_community():
    community = Community.query.get(1)  # single-community mode
    return community, None if community else "Community not found"

# --- Update community info (admin only) ---
def update_community(user: User, data):
    # For single-community mode, allow only admin to update
    if user.role != 'admin':
        return None, "Unauthorized: Only admin can update community info"

    community = Community.query.get(1)
    if not community:
        return None, "Community not found"

    community.name = data.get('name', community.name)
    community.city = data.get('city', community.city)
    community.area = data.get('area', community.area)
    community.pin = data.get('pin', community.pin)
    community.description = data.get('description', community.description)

    db.session.commit()
    return community, None
