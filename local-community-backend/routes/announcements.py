from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from controllers.announcement_controller import (
    create_announcement, get_announcement_by_id, get_all_announcements,
    update_announcement, delete_announcement
)
from controllers.user_controller import get_user_by_id

announcement_bp = Blueprint('announcement_bp', __name__)

# --- Create announcement (admin only) ---
@announcement_bp.route('/', methods=['POST'])
@jwt_required()
def create_new_announcement():
    # Get the current logged-in user
    current_user = get_user_by_id(get_jwt_identity())

    # Create announcement using controller
    announcement, error = create_announcement(current_user, request.json)

    # Handle errors (only possible: not admin)
    if error:
        return jsonify({'error': error}), 403

    # Return created announcement
    return jsonify({
        'message': 'Announcement created successfully',
        'announcement': announcement.to_dict()
    }), 201


# --- Get all announcements (any member) ---
@announcement_bp.route('/', methods=['GET'])
@jwt_required()
def list_announcements():
    announcements = get_all_announcements()  # no params needed
    return jsonify([a.to_dict() for a in announcements]), 200



# Get single announcement (community members only)
@announcement_bp.route('/<int:announcement_id>', methods=['GET'])
@jwt_required()
def get_single_announcement(announcement_id):
    announcement, error = get_announcement_by_id(announcement_id)  # user param unused
    if error:
        return jsonify({'error': error}), 404
    return jsonify(announcement.to_dict()), 200


# --- Update announcement (admin only) ---
@announcement_bp.route('/<int:announcement_id>', methods=['PUT'])
@jwt_required()
def update_announcement_route(announcement_id):
    current_user = get_user_by_id(get_jwt_identity())

    announcement, error = update_announcement(current_user, announcement_id, request.json)
    if error:
        # Distinguish not found vs unauthorized
        if 'not found' in error.lower():
            return jsonify({'error': error}), 404
        return jsonify({'error': error}), 403

    return jsonify({
        'message': 'Announcement updated successfully',
        'announcement': announcement.to_dict()
    }), 200


# --- Delete announcement (admin only) ---
@announcement_bp.route('/<int:announcement_id>', methods=['DELETE'])
@jwt_required()
def delete_announcement_route(announcement_id):
    current_user = get_user_by_id(get_jwt_identity())

    success, error = delete_announcement(current_user, announcement_id)
    if error:
        if 'not found' in error.lower():
            return jsonify({'error': error}), 404
        return jsonify({'error': error}), 403

    return jsonify({'message': 'Announcement deleted successfully'}), 200

