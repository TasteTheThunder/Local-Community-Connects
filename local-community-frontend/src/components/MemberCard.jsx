import PropTypes from 'prop-types';
import { FiMail, FiCalendar, FiUser } from 'react-icons/fi';
import { formatDistanceToNow } from '../utils/helpers';

const MemberCard = ({ member }) => {
  const { 
    username, 
    email, 
    bio, 
    avatar_color, 
    created_at,
    role 
  } = member;

  const isAdmin = role === 'admin';

  return (
    <div className="bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 overflow-hidden border border-gray-100 hover:scale-[1.02] max-w-sm mx-auto w-full">
      {/* Header Section with Avatar */}
      <div className="bg-linear-to-br from-purple-500 to-indigo-600 p-4 text-center relative">
        {/* Admin Badge */}
        {isAdmin && (
          <div className="absolute top-2 right-2 z-10">
            <span className="px-2 py-0.5 rounded-full text-[9px] font-bold uppercase tracking-wider shadow-sm bg-amber-400 text-amber-900">
              Admin
            </span>
          </div>
        )}

        {/* Avatar */}
        <div className="flex justify-center mb-3">
          <div className="relative">
            <div 
              className="w-20 h-20 rounded-full flex items-center justify-center text-white text-2xl font-bold shadow-lg ring-4 ring-white/30"
              style={{ backgroundColor: avatar_color || '#8B5CF6' }}
            >
              {username?.charAt(0).toUpperCase()}
            </div>
            <div className="absolute bottom-0 right-0 w-5 h-5 bg-green-500 rounded-full border-3 border-white"></div>
          </div>
        </div>

        {/* Username */}
        <h3 className="text-lg font-bold text-white mb-1 line-clamp-1">
          {username}
        </h3>
        
        {/* Member Since Badge */}
        <span className="inline-block px-2.5 py-1 rounded-full text-[9px] font-bold uppercase tracking-wider shadow-sm bg-white/20 backdrop-blur-sm text-white">
          Member
        </span>
      </div>

      {/* Content Section */}
      <div className="p-3 space-y-2.5">
        {/* Bio */}
        {bio && (
          <div className="bg-gray-50 rounded-lg p-2.5 border border-gray-100">
            <div className="flex items-center gap-1.5 mb-1.5">
              <FiUser className="w-3 h-3 text-purple-600" />
              <span className="text-[9px] font-bold text-gray-600 uppercase tracking-wide">
                About
              </span>
            </div>
            <p className="text-xs text-gray-600 leading-relaxed line-clamp-2">
              {bio}
            </p>
          </div>
        )}

        {/* Contact Info */}
        <div className="space-y-1.5 pt-1.5 border-t border-gray-100">
          <div className="flex items-center text-[11px] text-gray-700">
            <FiMail className="w-3 h-3 mr-1.5 text-purple-500" />
            <span className="truncate">{email}</span>
          </div>

          <div className="flex items-center text-[11px] text-gray-500">
            <FiCalendar className="w-3 h-3 mr-1.5 text-gray-400" />
            <span>Joined {formatDistanceToNow(created_at)}</span>
          </div>
        </div>

        {/* Stats or Action */}
        <div className="pt-1.5 border-t border-gray-100">
          <div className="flex items-center justify-center">
            <span className="text-[10px] text-gray-500 font-medium">
              Active Community Member
            </span>
          </div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="h-1 bg-linear-to-r from-purple-500 to-indigo-600"></div>
    </div>
  );
};

MemberCard.propTypes = {
  member: PropTypes.shape({
    username: PropTypes.string.isRequired,
    email: PropTypes.string.isRequired,
    bio: PropTypes.string,
    avatar_color: PropTypes.string,
    created_at: PropTypes.string.isRequired,
    role: PropTypes.string,
  }).isRequired,
};

export default MemberCard;
