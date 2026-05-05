from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from controllers.service_controller import (
    create_service,
    get_service_by_id,
    get_services,
    update_service,
    delete_service,
    join_service,
    leave_service,
    accept_offered_service
)
from controllers.user_controller import get_user_by_id

service_bp = Blueprint('service_bp', __name__)

# ---------------------------------------------------------------------
# Create a new service (request or offer)
# ---------------------------------------------------------------------
@service_bp.route('/', methods=['POST'])
@jwt_required()
def create_new_service():
    current_user = get_user_by_id(get_jwt_identity())
    service, error = create_service(current_user, request.json)
    if error:
        return jsonify({'error': error}), 400
    return jsonify({'service': service.to_dict()}), 201

# ---------------------------------------------------------------------
# List services with filter
@service_bp.route('/', methods=['GET'])
@jwt_required()
def list_services():
    current_user = get_user_by_id(get_jwt_identity())
    filter_type = request.args.get('filter')  # e.g., "available_to_provide"
    status = request.args.get('status')       # e.g., "pending" or "completed"
    services, _ = get_services(current_user, filter_type, status)
    return jsonify([s.to_dict() for s in services]), 200


# ---------------------------------------------------------------------
# Get a single service by ID
# ---------------------------------------------------------------------
@service_bp.route('/<int:service_id>', methods=['GET'])
@jwt_required()
def get_single_service(service_id):
    service = get_service_by_id(service_id)
    if not service:
        return jsonify({'error': 'Service not found'}), 404
    return jsonify(service.to_dict()), 200

# ---------------------------------------------------------------------
# Update a service (only requester or admin)
# ---------------------------------------------------------------------
@service_bp.route('/<int:service_id>', methods=['PUT'])
@jwt_required()
def update_single_service(service_id):
    current_user = get_user_by_id(get_jwt_identity())
    service, error = update_service(current_user, service_id, request.json)
    if error:
        return jsonify({'error': error}), 403
    return jsonify({'message': 'Service updated', 'service': service.to_dict()}), 200

# ---------------------------------------------------------------------
# Delete a service (only requester or admin)
# ---------------------------------------------------------------------
@service_bp.route('/<int:service_id>', methods=['DELETE'])
@jwt_required()
def delete_single_service(service_id):
    current_user = get_user_by_id(get_jwt_identity())
    success, error = delete_service(current_user, service_id)
    if error:
        return jsonify({'error': error}), 403
    return jsonify({'message': 'Service deleted successfully'}), 200

# ---------------------------------------------------------------------
# Join a service (become provider)
# ---------------------------------------------------------------------
@service_bp.route('/<int:service_id>/join', methods=['POST'])
@jwt_required()
def join_service_route(service_id):
    current_user = get_user_by_id(get_jwt_identity())
    service, error = join_service(current_user, service_id)
    if error:
        return jsonify({'error': error}), 400
    return jsonify({'message': 'Successfully joined the service', 'service': service.to_dict()}), 200

# ---------------------------------------------------------------------
# Leave a service (withdraw as provider)
# ---------------------------------------------------------------------
@service_bp.route('/<int:service_id>/leave', methods=['POST'])
@jwt_required()
def leave_service_route(service_id):
    current_user = get_user_by_id(get_jwt_identity())
    service, error = leave_service(current_user, service_id)
    if error:
        return jsonify({'error': error}), 400
    return jsonify({'message': 'Successfully left the service', 'service': service.to_dict()}), 200

# Accept an offered service
@service_bp.route('/<int:service_id>/accept', methods=['POST'])
@jwt_required()
def accept_offered_service_route(service_id):
    current_user = get_user_by_id(get_jwt_identity())
    service, message = accept_offered_service(current_user, service_id)
    if not service:
        return jsonify({'error': message}), 400

    return jsonify({'message': message, 'service': service.to_dict()}), 200

