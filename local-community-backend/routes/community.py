from flask import Blueprint, request, jsonify
from flask_jwt_extended import jwt_required, get_jwt_identity
from controllers.community_controller import get_community, update_community
from controllers.user_controller import get_user_by_id

community_bp = Blueprint('community_bp', __name__)

# --- Get community info ---
@community_bp.route('/', methods=['GET'])
@jwt_required()
def get_community_route():
    community, error = get_community()
    if error:
        return jsonify({'error': error}), 404
    return jsonify(community.to_dict()), 200

# --- Update community info ---
@community_bp.route('/', methods=['PUT'])
@jwt_required()
def update_community_route():
    current_user = get_user_by_id(get_jwt_identity())
    community, error = update_community(current_user, request.json)
    if error:
        return jsonify({'error': error}), 403
    return jsonify(community.to_dict()), 200
