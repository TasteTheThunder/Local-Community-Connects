import PropTypes from 'prop-types';
import { FiBriefcase, FiMapPin, FiEdit2, FiTrash2, FiCheckCircle, FiClock, FiUser, FiUserPlus, FiUserMinus } from 'react-icons/fi';
import { formatDistanceToNow } from '../utils/helpers';

const ServiceCard = ({ 
  service, 
  onEdit, 
  onDelete, 
  onJoin,
  onLeave,
  onAccept,
  onClick,
  isRequester = false,
  isProvider = false,
  currentUserId,
  readOnly = false
}) => {
  const { 
    service_id, 
    title, 
    description, 
    service_type, 
    status, 
    location,
    request_date,
    provider_id,
    requester_id
  } = service;

  const isRequest = service_type === 'requested';
  const isOffer = service_type === 'offered';
  const isPending = status === 'pending';
  const isCompleted = status === 'completed';

  // Get background color based on type
  const getTypeColor = () => {
    if (isRequest) return 'from-purple-500 to-indigo-600';
    return 'from-purple-500 to-indigo-600';
  };

  return (
    <div 
      className={`bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border border-gray-100 relative max-w-sm mx-auto w-full ${
        readOnly ? '' : 'hover:scale-[1.02] cursor-pointer'
      } ${isCompleted ? 'opacity-75' : ''}`}
      onClick={() => !readOnly && onClick && onClick(service)}
    >
      {/* Status Badge - Top Right */}
      <div className="absolute top-1 right-1 z-10">
        <span className={`px-1.5 py-0.5 rounded text-[8px] font-semibold uppercase tracking-wide ${
          isCompleted 
            ? 'bg-green-100 text-green-700' 
            : 'bg-yellow-100 text-yellow-700'
        }`}>
          {isCompleted ? 'Done' : 'Open'}
        </span>
      </div>

      {/* Admin Actions - Top Left */}
      {isRequester && isPending && !provider_id && (
        <div className="absolute top-1 left-1 z-10 flex items-center gap-0.5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit && onEdit(service);
            }}
            className="p-0.5 bg-white rounded text-blue-600 hover:bg-blue-50 transition-colors shadow-sm"
            title="Edit"
          >
            <FiEdit2 className="w-3 h-3" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete && onDelete(service_id);
            }}
            className="p-0.5 bg-white rounded text-red-600 hover:bg-red-50 transition-colors shadow-sm"
            title="Delete"
          >
            <FiTrash2 className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Header Section with Icon */}
      <div className={`bg-linear-to-br ${getTypeColor()} p-2 text-center relative`}>
        {/* Custom Icon */}
        <div className="inline-flex items-center justify-center mb-1">
          {isRequest ? (
            // Request Help Icon - Hand with raised finger
            <div className="relative">
              <div className="text-4xl">🙋</div>
            </div>
          ) : (
            // Offer Service Icon - Handshake/Heart hands
            <div className="relative">
              <div className="text-4xl">🤝</div>
            </div>
          )}
        </div>
        <h3 className="text-sm font-bold text-white mb-0.5 line-clamp-1 px-1">
          {title}
        </h3>
        <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider shadow-sm ${
          isRequest 
            ? 'bg-yellow-400 text-yellow-900' 
            : 'bg-green-400 text-green-900'
        }`}>
          {isRequest ? 'Request Help' : 'Offer Service'}
        </span>
      </div>

      {/* Content Section */}
      <div className="p-2.5 space-y-1.5">
        {/* Description */}
        <p className="text-gray-600 text-xs leading-snug line-clamp-2">
          {description || 'No description provided'}
        </p>

        {/* Service Details */}
        <div className="space-y-0.5 pt-1.5 border-t border-gray-100">
          {location && (
            <div className="flex items-center text-[11px] text-gray-700">
              <FiMapPin className="w-3 h-3 mr-1 text-red-500" />
              <span className="truncate font-semibold">{location}</span>
            </div>
          )}

          <div className="flex items-center text-[11px] text-gray-500">
            <FiClock className="w-3 h-3 mr-1 text-gray-400" />
            <span>Posted {formatDistanceToNow(request_date)}</span>
          </div>

          {provider_id && (
            <div className="flex items-center text-[11px] text-indigo-600">
              <FiUser className="w-3 h-3 mr-1" />
              <span>Provider assigned</span>
            </div>
          )}
        </div>

        {/* Actions */}
        {!readOnly && (
          <div className="flex flex-wrap items-center gap-1 pt-1.5 border-t border-gray-100">
            {/* Requester Badge */}
            {isRequester && (
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-blue-100 text-blue-700 font-semibold">
                <FiUser className="w-2.5 h-2.5 mr-0.5" />
                Your {isRequest ? 'Request' : 'Offer'}
              </span>
            )}

            {/* Provider Actions for Requests */}
            {!isRequester && isRequest && isPending && !isProvider && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onJoin && onJoin(service_id);
                }}
                className="flex-1 flex items-center justify-center gap-1 px-2.5 py-1 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-all duration-200 text-[11px] font-semibold shadow-sm hover:shadow-md"
              >
                <FiUserPlus className="w-3 h-3" />
                <span>Provide Help</span>
              </button>
            )}

            {/* Provider can leave */}
            {isProvider && isPending && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onLeave && onLeave(service_id);
                }}
                className="flex-1 flex items-center justify-center gap-1 px-2.5 py-1 bg-red-50 text-red-600 rounded-md hover:bg-red-100 transition-all duration-200 text-[11px] font-semibold border border-red-200"
              >
                <FiUserMinus className="w-3 h-3" />
                <span>Withdraw</span>
              </button>
            )}

            {/* Accept Offered Service */}
            {!isRequester && isOffer && isPending && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  onAccept && onAccept(service_id);
              }}
              className="flex-1 flex items-center justify-center gap-1 px-2.5 py-1 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-all duration-200 text-[11px] font-semibold shadow-sm hover:shadow-md"
            >
              <FiCheckCircle className="w-3 h-3" />
              <span>Accept Service</span>
            </button>
          )}

            {/* Completed Message */}
            {isCompleted && (
              <div className="flex items-center justify-center gap-1 text-purple-600 text-[11px] font-semibold bg-purple-50 px-2 py-1 rounded-md border border-purple-200 w-full">
                <FiCheckCircle className="w-3 h-3" />
                <span>Completed</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

ServiceCard.propTypes = {
  service: PropTypes.shape({
    service_id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string,
    service_type: PropTypes.oneOf(['requested', 'offered']).isRequired,
    status: PropTypes.oneOf(['pending', 'completed']).isRequired,
    location: PropTypes.string,
    request_date: PropTypes.string,
    provider_id: PropTypes.number,
    requester_id: PropTypes.number,
  }).isRequired,
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
  onJoin: PropTypes.func,
  onLeave: PropTypes.func,
  onAccept: PropTypes.func,
  onClick: PropTypes.func,
  isRequester: PropTypes.bool,
  isProvider: PropTypes.bool,
  currentUserId: PropTypes.number,
  readOnly: PropTypes.bool,
};

export default ServiceCard;
