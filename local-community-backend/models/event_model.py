from models import db
from models.user_model import User
from models.community_model import Community
from datetime import datetime

class Event(db.Model):
    __tablename__ = 'Event'

    event_id = db.Column(db.Integer, primary_key=True)
    title = db.Column(db.String(255), nullable=False)
    description = db.Column(db.Text)
    event_date = db.Column(db.DateTime, nullable=False)
    location = db.Column(db.String(255))
    community_id = db.Column(
        db.Integer,
        db.ForeignKey('Community.community_id', ondelete='RESTRICT'),
        nullable=False,
        default=1
    )
    organizer_id = db.Column(
        db.Integer,
        db.ForeignKey('User.user_id', ondelete='SET NULL')
    )
    created_at = db.Column(db.DateTime, server_default=db.func.now())

    # Relationships
    organizer = db.relationship('User', backref=db.backref('organized_events', lazy=True))
    community = db.relationship('Community', backref=db.backref('events', lazy=True))
    attendees = db.relationship('User', secondary='UserEvent', backref=db.backref('joined_events', lazy=True))

    def to_dict(self):
        return {
            'event_id': self.event_id,
            'title': self.title,
            'description': self.description,
            'event_date': self.event_date.isoformat() if self.event_date else None,
            'location': self.location,
            'community_id': self.community_id,
            'organizer_id': self.organizer_id,
            'attendeesId': [u.user_id for u in self.attendees],   # ✅ renamed
            'attendeesCount': len(self.attendees),                # ✅ added
            'created_at': self.created_at.isoformat() if self.created_at else None
        }


    def __repr__(self):
        return f"<Event {self.title} ({self.event_id})>"
