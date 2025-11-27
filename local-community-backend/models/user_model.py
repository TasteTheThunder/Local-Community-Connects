from models import db
from utils.hash import hash_password, verify_password

class User(db.Model):
    __tablename__ = 'User'

    user_id = db.Column(db.Integer, primary_key=True)
    username = db.Column(db.String(255), nullable=False)
    email = db.Column(db.String(255), nullable=False, unique=True)
    password = db.Column(db.String(255), nullable=False)
    bio = db.Column(db.Text, default='')
    phone_number = db.Column(db.String(20), default='')
    avatar_color = db.Column(db.String(50), default='')
    role = db.Column(db.Enum('admin', 'user'), default='user', server_default='user')
    community_id = db.Column(
    db.Integer, 
    db.ForeignKey('Community.community_id'), 
    nullable=False, 
    default=1,        # <--- Add this
    server_default='1' # optional, ensures DB-level default
)

    created_at = db.Column(db.DateTime, server_default=db.func.now())

    # --- Password methods ---
    def set_password(self, password):
        self.password = hash_password(password)

    def check_password(self, password):
        return verify_password(self.password, password)

    # --- Convert object to dictionary ---
    def to_dict(self):
        return {
            "user_id": self.user_id,
            "username": self.username,
            "email": self.email,
            "bio": self.bio,
            "phone_number": self.phone_number,
            "avatar_color": self.avatar_color,
            "role": self.role,
            "community_id": self.community_id,
            "created_at": self.created_at.isoformat() if self.created_at else None
        }

    def __repr__(self):
        return f"<User {self.username} ({self.email})>"
