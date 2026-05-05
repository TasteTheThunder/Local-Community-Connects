from models import db

class Announcement(db.Model):
    __tablename__ = 'Announcement'

    announcement_id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(255), nullable=False)
    content = db.Column(db.Text, nullable=False)
    publish_date = db.Column(db.DateTime, server_default=db.func.now())
    expiry_date = db.Column(db.DateTime, nullable=True)
    author_id = db.Column(db.Integer, db.ForeignKey('User.user_id', ondelete='CASCADE'), nullable=False)
    community_id = db.Column(
    db.Integer, 
    db.ForeignKey('Community.community_id', ondelete='CASCADE'), 
    nullable=False, 
    default=1,          # Python-side default
    server_default='1'  # DB-side default
)

    def to_dict(self):
        return {
            "announcement_id": self.announcement_id,
            "title": self.title,
            "content": self.content,
            "publish_date": self.publish_date.isoformat() if self.publish_date else None,
            "expiry_date": self.expiry_date.isoformat() if self.expiry_date else None,
            "author_id": self.author_id,
            "community_id": self.community_id
        }
