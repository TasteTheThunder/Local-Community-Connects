import PropTypes from 'prop-types';
import { FiCalendar, FiMapPin, FiUsers, FiEdit2, FiTrash2, FiUserCheck, FiUserX, FiClock } from 'react-icons/fi';
import { formatDate, formatDistanceToNow } from '../utils/helpers';

const EventCard = ({ 
  event, 
  onEdit, 
  onDelete, 
  onJoin, 
  onLeave,
  isOrganizer = false,
  isAttending = false,
  currentUserId,
  onClick,
  readOnly = false
}) => {
  const { 
    event_id, 
    title, 
    description, 
    event_date, 
    location, 
    attendeesCount = 0,
    organizer_id,
    created_at
  } = event;

  // Check if event has passed
  const isPastEvent = new Date(event_date) < new Date();
  const isUpcoming = !isPastEvent;

  return (
    <div 
      onClick={() => !readOnly && onClick && onClick(event)}
      className={`bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border border-gray-100 relative max-w-sm mx-auto w-full ${
        readOnly ? '' : 'hover:scale-[1.02] cursor-pointer'
      } ${isPastEvent ? 'opacity-75' : ''
    }`}>
      {/* Status Badge - Top Right */}
      <div className="absolute top-1 right-1 z-10">
        <span className={`px-1.5 py-0.5 rounded text-[8px] font-semibold uppercase tracking-wide ${
          isPastEvent 
            ? 'bg-gray-100 text-gray-600' 
            : 'bg-purple-100 text-purple-700'
        }`}>
          {isPastEvent ? 'Past' : 'Upcoming'}
        </span>
      </div>

      {/* Organizer Actions - Top Left */}
      {isOrganizer && (
        <div className="absolute top-1 left-1 z-10 flex items-center gap-0.5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit && onEdit(event);
            }}
            className="p-0.5 bg-white rounded text-blue-600 hover:bg-blue-50 transition-colors shadow-sm"
            title="Edit"
          >
            <FiEdit2 className="w-3 h-3" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete && onDelete(event_id);
            }}
            className="p-0.5 bg-white rounded text-red-600 hover:bg-red-50 transition-colors shadow-sm"
            title="Delete"
          >
            <FiTrash2 className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Header Section with Icon */}
      <div className="bg-linear-to-br from-purple-500 to-indigo-600 p-2 text-center relative">
        {/* Custom Event Icon */}
        <div className="inline-flex items-center justify-center mb-1">
          <div className="text-4xl">📅</div>
        </div>
        <h3 className="text-sm font-bold text-white mb-0.5 line-clamp-1 px-1">
          {title}
        </h3>
        <span className="inline-block px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider shadow-sm bg-amber-400 text-amber-900">
          {isPastEvent ? 'Past Event' : 'Upcoming Event'}
        </span>
      </div>

      {/* Content Section */}
      <div className="p-2.5 space-y-1.5">
        {/* Description */}
        <p className="text-gray-600 text-xs leading-snug line-clamp-2">
          {description || 'No description provided'}
        </p>

        {/* Event Details */}
        <div className="space-y-0.5 pt-1.5 border-t border-gray-100">
          <div className="flex items-center text-[11px] text-gray-700">
            <FiCalendar className="w-3 h-3 mr-1 text-purple-600" />
            <span className="font-semibold">{formatDate(event_date)}</span>
          </div>
          
          {location && (
            <div className="flex items-center text-[11px] text-gray-700">
              <FiMapPin className="w-3 h-3 mr-1 text-red-500" />
              <span className="truncate font-semibold">{location}</span>
            </div>
          )}

          <div className="flex items-center text-[11px] text-gray-500">
            <FiUsers className="w-3 h-3 mr-1 text-gray-400" />
            <span>{attendeesCount} {attendeesCount === 1 ? 'attendee' : 'attendees'}</span>
          </div>
        </div>

        {/* Actions */}
        {!readOnly && (
          <div className="flex flex-wrap items-center gap-1 pt-1.5 border-t border-gray-100">
            {/* Organizer Badge */}
            {isOrganizer && (
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-purple-100 text-purple-700 font-semibold">
                <FiCalendar className="w-2.5 h-2.5 mr-0.5" />
                Your Event
              </span>
            )}

            {/* Attending Badge */}
            {isAttending && !isOrganizer && (
              <span className="inline-flex items-center px-1.5 py-0.5 rounded text-[9px] bg-indigo-100 text-indigo-700 font-semibold">
                <FiUserCheck className="w-2.5 h-2.5 mr-0.5" />
                Attending
              </span>
            )}

            {/* Join/Leave Button */}
            {!isOrganizer && isUpcoming && (
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  isAttending ? onLeave(event_id) : onJoin(event_id);
                }}
                className={`flex-1 flex items-center justify-center gap-1 px-2.5 py-1 rounded-md text-[11px] font-semibold shadow-sm transition-all duration-200 ${
                  isAttending
                    ? 'bg-red-50 text-red-600 hover:bg-red-100 border border-red-200'
                    : 'bg-purple-600 text-white hover:bg-purple-700 hover:shadow-md'
                }`}
              >
                {isAttending ? (
                  <>
                    <FiUserX className="w-3 h-3" />
                    <span>Leave</span>
                  </>
                ) : (
                  <>
                    <FiUserCheck className="w-3 h-3" />
                    <span>Join Event</span>
                  </>
                )}
              </button>
            )}

            {/* Past Event Message */}
            {isPastEvent && !isOrganizer && (
              <div className="flex items-center justify-center gap-1 text-gray-600 text-[11px] font-semibold bg-gray-50 px-2 py-1 rounded-md border border-gray-200 w-full">
                <FiClock className="w-3 h-3" />
                <span>Event Ended</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

EventCard.propTypes = {
  event: PropTypes.shape({
    event_id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    description: PropTypes.string,
    event_date: PropTypes.string.isRequired,
    location: PropTypes.string,
    attendeesCount: PropTypes.number,
    organizer_id: PropTypes.number,
    created_at: PropTypes.string,
  }).isRequired,
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
  onJoin: PropTypes.func,
  onLeave: PropTypes.func,
  isOrganizer: PropTypes.bool,
  isAttending: PropTypes.bool,
  currentUserId: PropTypes.number,
  onClick: PropTypes.func,
  readOnly: PropTypes.bool,
};

export default EventCard;
