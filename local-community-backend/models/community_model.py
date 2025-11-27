from models import db

class Community(db.Model):
    __tablename__ = 'Community'

    community_id = db.Column(db.Integer, primary_key=True, default=1)  # single community
    name = db.Column(db.String(255), nullable=False)
    city = db.Column(db.String(100))
    area = db.Column(db.String(100))
    pin = db.Column(db.String(20))
    description = db.Column(db.Text)

    # Relationship to users
    users = db.relationship('User', backref='community', lazy=True)

    def to_dict(self):
        return {
            "community_id": self.community_id,
            "name": self.name,
            "city": self.city,
            "area": self.area,
            "pin": self.pin,
            "description": self.description,
            "members_count": len(self.users)
        }
