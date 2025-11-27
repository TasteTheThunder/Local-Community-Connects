from models import db
from datetime import datetime

class Service(db.Model):
    __tablename__ = 'Service'

    service_id = db.Column(db.Integer, primary_key=True, autoincrement=True)
    requester_id = db.Column(db.Integer, db.ForeignKey('User.user_id', ondelete='CASCADE'))
    provider_id = db.Column(db.Integer, db.ForeignKey('User.user_id', ondelete='SET NULL'))
    service_type = db.Column(db.Enum('requested', 'offered'), nullable=False)
    title = db.Column(db.String(255))
    description = db.Column(db.Text)
    location = db.Column(db.String(255))
    status = db.Column(db.Enum('pending', 'completed'), default='pending')
    request_date = db.Column(db.DateTime, default=datetime.utcnow)
    completion_date = db.Column(db.DateTime)
    community_id = db.Column(
        db.Integer,
        db.ForeignKey('Community.community_id', ondelete='RESTRICT'),
        nullable=False,
        default=1
    )

    # Relationships
    requester = db.relationship('User', foreign_keys=[requester_id], backref='requested_services')
    provider = db.relationship('User', foreign_keys=[provider_id], backref='provided_services')
    community = db.relationship('Community', backref='services')

    def __repr__(self):
        return f'<Service {self.service_id} - {self.title}>'

    def to_dict(self):
        return {
            "service_id": self.service_id,
            "requester_id": self.requester_id,
            "provider_id": self.provider_id,
            "service_type": self.service_type,
            "title": self.title,
            "description": self.description,
            "location": self.location,
            "status": self.status,
            "request_date": self.request_date.isoformat() if self.request_date else None,
            "completion_date": self.completion_date.isoformat() if self.completion_date else None,
            "community_id": self.community_id
        }
