from models import db
from models.event_model import Event
from models.user_model import User
from utils.validators import is_valid_name, is_valid_text
from datetime import datetime
from dateutil import parser

# --- Create Event ---
def create_event(user: User, data):
    title = data.get('title')
    description = data.get('description', '')
    event_date = data.get('event_date')
    location = data.get('location', '')
    community_id = 1  # Single-community mode

    if not is_valid_name(title) or not is_valid_text(description):
        return None, "Invalid title or description"

    try:
        event_date = parser.isoparse(event_date)
    except Exception:
        return None, "Invalid event date format"

    if event_date < datetime.now():
        return None, "Event date cannot be in the past"

    event = Event(
        title=title,
        description=description,
        event_date=event_date,
        location=location,
        community_id=community_id,
        organizer_id=user.user_id
    )
    db.session.add(event)
    db.session.commit()
    return event, None

# --- Get Event by ID ---
def get_event_by_id(event_id):
    return Event.query.get(event_id)

# --- Get all Events (optional filter by community or join status) ---
def get_events(user=None, community_id=None, filter_type=None):
    query = Event.query

    if community_id:
        query = query.filter_by(community_id=community_id)

    events = query.all()

    # If no filter, return all
    if not user or not filter_type:
        return events

    joined_events = user.joined_events  # relationship list

    if filter_type == "joined":
        # Return only events user has joined
        return [event for event in events if event in joined_events]

    elif filter_type == "not_joined":
        # Return only events user has NOT joined
        return [event for event in events if event not in joined_events]

    else:
        return events


# --- Update Event ---
def update_event(user: User, event_id, data):
    event = get_event_by_id(event_id)
    if not event:
        return None, "Event not found"

    # Only organizer can update
    if event.organizer_id != user.user_id:
        return None, "Unauthorized: Only organizer can update event"

    if 'title' in data and not is_valid_name(data['title']):
        return None, "Invalid title"
    if 'description' in data and not is_valid_text(data['description']):
        return None, "Invalid description"

    event.title = data.get('title', event.title)
    event.description = data.get('description', event.description)
    if 'event_date' in data:
        try:
            event.event_date = datetime.fromisoformat(data['event_date'])
        except Exception:
            return None, "Invalid event date format"
    event.location = data.get('location', event.location)
    db.session.commit()
    return event, None

# --- Delete Event ---
def delete_event(user: User, event_id):
    event = get_event_by_id(event_id)
    if not event:
        return False, "Event not found"

    # Only admin or organizer can delete
    if user.role != 'admin' and event.organizer_id != user.user_id:
        return False, "Unauthorized: Only the organizer or an admin can delete this event"

    db.session.delete(event)
    db.session.commit()
    return True, None

# --- Join Event ---
def join_event(user: User, event_id):
    event = get_event_by_id(event_id)
    if not event:
        return None, "Event not found"

    if event.event_date < datetime.now():
        return None, "Cannot join past events"

    if user in event.attendees:
        return None, "User already joined"

    event.attendees.append(user)
    db.session.commit()
    return event, None

# --- Leave Event ---
def leave_event(user: User, event_id):
    event = get_event_by_id(event_id)
    if not event:
        return None, "Event not found"

    if user not in event.attendees:
        return None, "User has not joined this event"

    event.attendees.remove(user)
    db.session.commit()
    return event, None
