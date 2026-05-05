from models import db
from models.user_model import User
from models.event_model import Event

class UserEvent(db.Model):
    __tablename__ = 'UserEvent'

    user_id = db.Column(db.Integer, db.ForeignKey('User.user_id'), primary_key=True)
    event_id = db.Column(db.Integer, db.ForeignKey('Event.event_id'), primary_key=True)
    join_date = db.Column(db.DateTime, server_default=db.func.now())
