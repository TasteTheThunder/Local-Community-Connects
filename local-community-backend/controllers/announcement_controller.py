from models import db
from models.announcement_model import Announcement
from controllers.user_controller import get_user_by_id
from utils.validators import is_valid_name, is_valid_text

# --- Create a new announcement (admin only) ---
def create_announcement(admin_user, data):
    if admin_user.role != 'admin':
        return None, 'Only community admin can create announcements'

    title = data.get('title', '').strip()
    content = data.get('content', '').strip()
    expiry_date = data.get('expiry_date') or data.get('expires_at')  # Support both field names

    if not is_valid_name(title):
        return None, 'Invalid title'
    if not is_valid_text(content):
        return None, 'Invalid content'

    announcement = Announcement(
        title=title,
        content=content,
        community_id=1,  # default community
        author_id=admin_user.user_id,
        expiry_date=expiry_date
    )
    db.session.add(announcement)
    db.session.commit()
    return announcement, None


# Get announcement by ID (only community members can access)
def get_announcement_by_id(announcement_id):
    announcement = Announcement.query.get(announcement_id)
    if not announcement:
        return None, 'Announcement not found'
    return announcement, None


# --- Get all announcements (optionally by community) ---
def get_all_announcements():
    return Announcement.query.filter_by(community_id=1).all()

# --- Update announcement (admin only) ---
def update_announcement(admin_user, announcement_id, data):
    announcement, error = get_announcement_by_id(announcement_id)
    if error:
        return None, error
    
    if admin_user.role != 'admin':
        return None, 'Only community admin can update'

    if 'title' in data and not is_valid_name(data['title']):
        return None, 'Invalid title'
    if 'content' in data and not is_valid_text(data['content']):
        return None, 'Invalid content'

    announcement.title = data.get('title', announcement.title)
    announcement.content = data.get('content', announcement.content)
    
    # Update expiry_date if provided (support both field names)
    if 'expiry_date' in data or 'expires_at' in data:
        announcement.expiry_date = data.get('expiry_date') or data.get('expires_at')
    
    db.session.commit()
    return announcement, None


# --- Delete announcement (admin only) ---
def delete_announcement(admin_user, announcement_id):
    announcement,error = get_announcement_by_id(announcement_id)
    if error:
        return False, error
    
    
    # Admin-only check
    if admin_user.role != 'admin':
        return False, 'Only community admin can delete'

    db.session.delete(announcement)
    db.session.commit()
    return True, None
