from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from controllers.event_controller import (
    create_event, get_event_by_id, get_events,
    update_event, delete_event, join_event, leave_event
)
from controllers.user_controller import get_user_by_id

event_bp = Blueprint('event_bp', __name__)

# --- Create Event ---
@event_bp.route('/', methods=['POST'])
@jwt_required()
def create_new_event():
    current_user = get_user_by_id(get_jwt_identity())
    event, error = create_event(current_user, request.json)
    if error:
        return jsonify({
        'success': False,
        'error': error
    }), 400

    return jsonify({
    'success': True,
    'message': 'Event created successfully',
    'data': event.to_dict()
    }),200 

# --- List Events with filter ---
@event_bp.route('/', methods=['GET'])
@jwt_required()
def list_events():
    current_user = get_user_by_id(get_jwt_identity())
    community_id = request.args.get('community_id', type=int)
    filter_type = request.args.get('filter')  # 'joined' or 'not_joined'

    events = get_events(user=current_user, community_id=community_id, filter_type=filter_type)
    return jsonify([e.to_dict() for e in events]), 200


# --- Get Single Event ---
@event_bp.route('/<int:event_id>', methods=['GET'])
@jwt_required()
def get_single_event(event_id):
    event = get_event_by_id(event_id)
    if not event:
        return jsonify({'error': 'Event not found'}), 404
    return jsonify(event.to_dict()), 200

# --- Update Event ---
@event_bp.route('/<int:event_id>', methods=['PUT'])
@jwt_required()
def update_event_route(event_id):
    current_user = get_user_by_id(get_jwt_identity())
    event, error = update_event(current_user, event_id, request.json)
    if error:
        return jsonify({'error': error}), 403
    return jsonify({'message': 'Event updated', 'event': event.to_dict()}), 200

# --- Delete Event ---
@event_bp.route('/<int:event_id>', methods=['DELETE'])
@jwt_required()
def delete_event_route(event_id):
    current_user = get_user_by_id(get_jwt_identity())
    success, error = delete_event(current_user, event_id)
    if error:
        return jsonify({'error': error}), 403
    return jsonify({'message': 'Event deleted successfully'}), 200

# --- Join Event ---
@event_bp.route('/<int:event_id>/join', methods=['POST'])
@jwt_required()
def join_event_route(event_id):
    current_user = get_user_by_id(get_jwt_identity())
    event, error = join_event(current_user, event_id)
    if error:
        return jsonify({'error': error}), 400
    return jsonify({'message': 'Joined event successfully', 'event': event.to_dict()}), 200

# --- Leave Event ---
@event_bp.route('/<int:event_id>/leave', methods=['POST'])
@jwt_required()
def leave_event_route(event_id):
    current_user = get_user_by_id(get_jwt_identity())
    event, error = leave_event(current_user, event_id)
    if error:
        return jsonify({'error': error}), 400
    return jsonify({'message': 'Left event successfully', 'event': event.to_dict()}), 200
