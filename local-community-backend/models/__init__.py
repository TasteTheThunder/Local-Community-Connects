# models/__init__.py
from .db import db  # import the same db instance
from .user_model import User
from .community_model import Community
from .service_model import Service
from .announcement_model import Announcement
from .event_model import Event
from .user_event_model import UserEvent  # also include this if you have it
