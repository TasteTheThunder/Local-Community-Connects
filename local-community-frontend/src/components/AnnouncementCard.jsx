import PropTypes from 'prop-types';
import { FiBell, FiCalendar, FiUser, FiEdit2, FiTrash2, FiClock } from 'react-icons/fi';
import { formatDistanceToNow, formatExpiryDate } from '../utils/helpers';

const AnnouncementCard = ({ 
  announcement, 
  onEdit, 
  onDelete,
  onClick, 
  isAdmin = false,
  authorName = 'Admin',
  readOnly = false
}) => {
  const { 
    announcement_id, 
    title, 
    content, 
    publish_date, 
    expiry_date 
  } = announcement;

  // Check if announcement is expired
  const isExpired = expiry_date && new Date(expiry_date) < new Date();

  return (
    <div 
      className={`bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden relative max-w-sm mx-auto w-full ${
        readOnly ? '' : 'hover:scale-[1.02] cursor-pointer'
      } ${isExpired ? 'opacity-75' : ''}`}
      onClick={() => !readOnly && onClick && onClick(announcement)}
    >
      {/* Status Badge - Top Right */}
      <div className="absolute top-1 right-1 z-10">
        <span className={`px-1.5 py-0.5 rounded text-[8px] font-semibold uppercase tracking-wide ${
          isExpired 
            ? 'bg-gray-100 text-gray-600' 
            : 'bg-purple-100 text-purple-700'
        }`}>
          {isExpired ? 'Expired' : 'Active'}
        </span>
      </div>

      {/* Admin Actions - Top Left */}
      {isAdmin && !readOnly && (
        <div className="absolute top-1 left-1 z-10 flex items-center gap-0.5">
          <button
            onClick={(e) => {
              e.stopPropagation();
              onEdit && onEdit(announcement);
            }}
            className="p-0.5 bg-white rounded text-blue-600 hover:bg-blue-50 transition-colors shadow-sm"
            title="Edit"
          >
            <FiEdit2 className="w-3 h-3" />
          </button>
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete && onDelete(announcement_id);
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
        {/* Custom Announcement Icon */}
        <div className="inline-flex items-center justify-center mb-1">
          <div className="text-4xl">📢</div>
        </div>
        <h3 className="text-sm font-bold text-white mb-0.5 line-clamp-1 px-1">
          {title}
        </h3>
        <span className={`inline-block px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider shadow-sm ${
          isExpired 
            ? 'bg-gray-400 text-gray-900' 
            : 'bg-amber-400 text-amber-900'
        }`}>
          {isExpired ? 'Expired' : 'Important'}
        </span>
      </div>

      {/* Content Section */}
      <div className="p-2.5 space-y-1.5">
        {/* Description */}
        <p className="text-gray-600 text-xs leading-snug line-clamp-2">
          {content}
        </p>

        {/* Announcement Details */}
        <div className="space-y-0.5 pt-1.5 border-t border-gray-100">
          <div className="flex items-center text-[11px] text-gray-700">
            <FiUser className="w-3 h-3 mr-1 text-purple-600" />
            <span className="font-semibold">{authorName}</span>
          </div>
          
          <div className="flex items-center text-[11px] text-gray-500">
            <FiCalendar className="w-3 h-3 mr-1 text-gray-400" />
            <span>Posted {formatDistanceToNow(publish_date)}</span>
          </div>

          {expiry_date && (
            <div className={`flex items-center text-[11px] ${
              isExpired ? 'text-gray-500' : 'text-indigo-600 font-semibold'
            }`}>
              <FiClock className="w-3 h-3 mr-1" />
              <span>
                {isExpired 
                  ? `Expired ${formatExpiryDate(expiry_date)}` 
                  : `Expires ${formatExpiryDate(expiry_date)}`
                }
              </span>
            </div>
          )}
        </div>

        {/* Actions */}
        {!readOnly && (
          <div className="flex flex-wrap items-center gap-1 pt-1.5 border-t border-gray-100">
            {!isExpired ? (
              <div className="flex items-center justify-center gap-1 text-purple-600 text-[11px] font-semibold bg-purple-50 px-2 py-1 rounded-md border border-purple-200 w-full">
                <FiBell className="w-3 h-3" />
                <span>Click to view details</span>
              </div>
            ) : (
              <div className="flex items-center justify-center gap-1 text-gray-600 text-[11px] font-semibold bg-gray-50 px-2 py-1 rounded-md border border-gray-200 w-full">
                <FiClock className="w-3 h-3" />
                <span>Announcement expired</span>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};

AnnouncementCard.propTypes = {
  announcement: PropTypes.shape({
    announcement_id: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    content: PropTypes.string.isRequired,
    publish_date: PropTypes.string.isRequired,
    expiry_date: PropTypes.string,
    author_id: PropTypes.number,
  }).isRequired,
  onEdit: PropTypes.func,
  onDelete: PropTypes.func,
  onClick: PropTypes.func,
  isAdmin: PropTypes.bool,
  authorName: PropTypes.string,
  readOnly: PropTypes.bool,
};

export default AnnouncementCard;
