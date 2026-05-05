from datetime import datetime
from models import db
from models.service_model import Service

# Get service by ID
def get_service_by_id(service_id):
    return Service.query.get(service_id)

# Create a new service (single-community mode)
def create_service(user, data):
    title = data.get('title')
    description = data.get('description')
    service_type = data.get('service_type')
    location = data.get('location')

    if service_type not in ['requested', 'offered']:
        return None, "Invalid service type"

    if service_type == 'requested':
        # For requested services, requester is the creator
        requester_id = user.user_id
        provider_id = None
        status = 'pending'
    else:  # offered
        # For offered services, provider is the creator
        requester_id = None
        provider_id = user.user_id
        status = 'pending'

    service = Service(
        requester_id=requester_id,
        provider_id=provider_id,
        service_type=service_type,
        title=title,
        description=description,
        location=location,
        status=status,
        community_id=1
    )

    db.session.add(service)
    db.session.commit()
    return service, None


# Update service (only requester or admin)
def update_service(user, service_id, data):
    service = Service.query.get(service_id)
    if not service:
        return None, "Service not found"

    # Only requester or admin can update
    if user.user_id != service.requester_id and user.role != 'admin':
        return None, "Unauthorized: Only requester or admin can update"

    service.title = data.get('title', service.title)
    service.description = data.get('description', service.description)
    service.location = data.get('location', service.location)
    db.session.commit()
    return service, None

# Mark service as completed (only provider or requester)
def complete_service(user, service_id):
    service = Service.query.get(service_id)
    if not service:
        return None, "Service not found"

    if user.user_id not in [service.requester_id, service.provider_id]:
        return None, "Unauthorized: Only requester or provider can mark complete"

    service.status = 'completed'
    service.completion_date = datetime.utcnow()
    db.session.commit()
    return service, None

# Assign provider (when someone accepts the service)
def assign_provider(user, service_id):
    service = Service.query.get(service_id)
    if not service:
        return None, "Service not found"

    if service.provider_id:
        return None, "Service already has a provider"

    service.provider_id = user.user_id
    db.session.commit()
    return service, None

# Delete service (only requester or admin)
def delete_service(user, service_id):
    service = Service.query.get(service_id)
    if not service:
        return False, "Service not found"

    if user.user_id != service.requester_id and user.role != 'admin':
        return False, "Unauthorized: Only requester or admin can delete"

    db.session.delete(service)
    db.session.commit()
    return True, None

# Join a service (become the provider for a requested service)
def join_service(user, service_id):
    service = get_service_by_id(service_id)
    if not service:
        return None, "Service not found"

    if user.user_id == service.requester_id:
        return None, "Cannot join your own service request"

    if service.provider_id:
        if service.provider_id == user.user_id:
            return None, "You have already joined this service"
        else:
            return None, "Service already joined by another user"

    service.provider_id = user.user_id
    service.status = 'completed'  # mark as completed immediately
    service.completion_date = datetime.utcnow()
    db.session.commit()
    return service, "Successfully joined the service"



# Leave a service (withdraw as provider)
def leave_service(user, service_id):
    service = get_service_by_id(service_id)
    if not service:
        return None, "Service not found"

    # Check if user is the provider
    if user.user_id != service.provider_id:
        return None, "You have already left this service"

    # Remove user as provider
    service.provider_id = None
    service.status = 'pending'  # revert to pending
    service.completion_date = None  # reset completion date

    db.session.commit()
    return service, "Successfully left the service"



from sqlalchemy import and_, or_

def get_services(user, filter_type=None, status=None):
    query = Service.query.filter_by(community_id=1)

    # Filter by availability
    if filter_type == 'available_to_provide':
        query = query.filter(
            Service.service_type == 'requested',
            Service.provider_id == None,
            Service.requester_id != user.user_id
        )
    elif filter_type == 'available_to_request':
        query = query.filter(
            Service.service_type == 'offered',
            Service.provider_id != user.user_id,  # user is not the provider
            or_(Service.requester_id == None, Service.requester_id == user.user_id)
        )

    # Status filter
    if status:
        status = status.lower()
        if status == 'pending':
            query = query.filter(
                or_(
                    and_(Service.service_type == 'requested', Service.provider_id == None),
                    and_(Service.service_type == 'offered',Service.requester_id == None)
                )
            )
                
        elif status == 'completed':
            query = query.filter(
                or_(
                    and_(Service.service_type == 'requested', Service.provider_id != None),
                    and_(Service.service_type == 'offered', Service.requester_id != None)
                )
            )

    services = query.all()
    return services, None


def accept_offered_service(user, service_id):
    service = Service.query.get(service_id)
    if not service:
        return None, "Service not found"

    if service.service_type != 'offered':
        return None, "Not an offered service"

    # Prevent provider from accepting their own offered service
    if service.provider_id == user.user_id:
        return None, "You cannot accept your own offered service"

    # Check if user already accepted
    if service.requester_id == user.user_id:
        return service, "You have already accepted this service"

    # Check if service already accepted by another user
    if service.requester_id is not None:
        return None, "Service already accepted by another user"

    # Accept the service
    service.requester_id = user.user_id
    service.status = 'completed'
    service.completion_date = datetime.utcnow()
    db.session.commit()
    return service, "Service accepted successfully"



