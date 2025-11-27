import PropTypes from "prop-types";
import { FiUsers, FiMapPin, FiEdit2 } from "react-icons/fi";

const CommunityCard = ({ community, isAdmin = false, onEdit }) => {
  const { name, city, area, pin, description } = community;

  return (
    <div className="bg-white rounded-lg shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-slate-200 hover:-translate-y-1 group">
      {/* Gradient Header - Matching Hero Section */}
      <div className="relative bg-linear-to-br from-slate-800 via-slate-900 to-gray-900 p-3 overflow-hidden">
        {/* Subtle Background Glow */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-600/10 rounded-full filter blur-3xl"></div>
        </div>

        {/* Minimal Dot Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage:
              "radial-gradient(circle, white 1px, transparent 1px)",
            backgroundSize: "40px 40px",
          }}
        ></div>

        <div className="relative flex items-start justify-between gap-2.5">
          <div className="flex items-start gap-2.5">
            <div className="w-10 h-10 bg-white/20 backdrop-blur-xl rounded-lg flex items-center justify-center shadow-xl group-hover:scale-110 transition-transform duration-300">
              <FiUsers className="w-5 h-5 text-white" />
            </div>
            <div className="grow">
              <h2 className="text-lg font-bold text-white mb-0.5 leading-tight">
                {name}
              </h2>
              <div className="flex items-center gap-1 text-gray-300">
                <div className="p-0.5 bg-white/20 rounded">
                  <FiMapPin className="w-3 h-3" />
                </div>
                <span className="text-[11px] font-medium">
                  {area}, {city} - {pin}
                </span>
              </div>
            </div>
          </div>
          {isAdmin && onEdit && (
            <button
              onClick={onEdit}
              className="px-3 py-1.5 bg-white/20 backdrop-blur-xl hover:bg-white/30 text-white rounded-lg transition-all duration-300 font-semibold text-xs flex items-center gap-1.5 shadow-md hover:shadow-lg hover:scale-105 border border-white/30"
            >
              <FiEdit2 className="w-3.5 h-3.5" />
              <span>Edit Info</span>
            </button>
          )}
        </div>
      </div>

      {/* Content Section */}
      <div className="p-4 flex flex-col gap-4 h-full min-h-[280px]">
        {/* Description Section */}
        {description && (
          <div className="flex-[2.2]">
            <div className="flex items-center gap-2 mb-3">
              <div className="flex items-center gap-1">
                <div className="h-1.5 w-1.5 bg-blue-600 rounded-full animate-pulse"></div>
                <div className="h-1 w-8 bg-linear-to-r from-blue-600 via-indigo-600 to-purple-600 rounded-full"></div>
              </div>
              <h3 className="text-xs font-bold bg-linear-to-r from-blue-700 via-indigo-700 to-purple-700 bg-clip-text text-transparent uppercase tracking-wider">
                About Community
              </h3>
            </div>
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-linear-to-r from-blue-400 via-indigo-400 to-purple-400 rounded-xl opacity-20 group-hover:opacity-30 transition duration-300 blur"></div>
              <p className="relative text-base text-slate-700 leading-relaxed bg-linear-to-br from-white via-blue-50/50 to-indigo-50/50 rounded-xl p-5 border border-slate-200 shadow-sm">
                {description}
              </p>
            </div>
          </div>
        )}

        {/* Info Cards Grid */}
        <div className="flex-1 grid grid-cols-2 gap-3">
          {/* Location Card */}
          <div className="relative bg-linear-to-br from-blue-50 via-indigo-50 to-blue-100 rounded-lg p-2.5 border border-blue-200 overflow-hidden group/card hover:border-blue-400 transition-all duration-300">
            <div className="absolute top-0 right-0 w-16 h-16 bg-blue-400/20 rounded-full -mr-8 -mt-8 blur-xl"></div>
            <div className="relative">
              <div className="flex items-center gap-1.5 mb-1.5">
                <div className="w-6 h-6 bg-linear-to-br from-blue-500 to-blue-600 rounded-lg flex items-center justify-center shadow-lg group-hover/card:scale-110 transition-transform duration-300">
                  <FiMapPin className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="text-[10px] font-bold text-blue-900 uppercase tracking-wide">
                  Location
                </span>
              </div>
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-blue-900">{area}</p>
                <p className="text-[11px] text-blue-700">{city}</p>
                <div className="inline-flex items-center gap-1 bg-blue-200/50 rounded px-1.5 py-0.5 mt-1">
                  <span className="text-[9px] font-semibold text-blue-800">
                    PIN:
                  </span>
                  <span className="text-[9px] font-bold text-blue-900">
                    {pin}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Card */}
          <div className="relative bg-linear-to-br from-emerald-50 via-teal-50 to-emerald-100 rounded-lg p-2.5 border border-emerald-200 overflow-hidden group/card hover:border-emerald-400 transition-all duration-300">
            <div className="absolute top-0 right-0 w-16 h-16 bg-emerald-400/20 rounded-full -mr-8 -mt-8 blur-xl"></div>
            <div className="relative">
              <div className="flex items-center gap-1.5 mb-1.5">
                <div className="w-6 h-6 bg-linear-to-br from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center shadow-lg group-hover/card:scale-110 transition-transform duration-300">
                  <FiUsers className="w-3.5 h-3.5 text-white" />
                </div>
                <span className="text-[10px] font-bold text-emerald-900 uppercase tracking-wide">
                  Contact
                </span>
              </div>
              <div className="space-y-0.5">
                <p className="text-xs font-bold text-emerald-900">
                  Community Admin
                </p>
                <p className="text-[11px] text-emerald-700">
                  Greenwood@community.com
                </p>
                <div className="inline-flex items-center gap-1 bg-emerald-200/50 rounded px-1.5 py-0.5 mt-1">
                  <span className="text-[9px] font-semibold text-emerald-800">
                    Phone:
                  </span>
                  <span className="text-[9px] font-bold text-emerald-900">
                    +91 9876543210
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom accent line */}
      <div className="h-0.5 bg-linear-to-r from-slate-700 via-slate-800 to-gray-900"></div>
    </div>
  );
};

CommunityCard.propTypes = {
  community: PropTypes.shape({
    name: PropTypes.string.isRequired,
    city: PropTypes.string,
    area: PropTypes.string,
    pin: PropTypes.string,
    description: PropTypes.string,
  }).isRequired,
  isAdmin: PropTypes.bool,
  onEdit: PropTypes.func,
};

export default CommunityCard;
