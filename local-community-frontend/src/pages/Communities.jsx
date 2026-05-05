import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiUsers, FiEdit2, FiX, FiMapPin, FiCalendar, FiBriefcase, FiBell } from 'react-icons/fi';
import { getCommunity, updateCommunity } from '../api/communityApi';
import { getAllEvents } from '../api/eventApi';
import { getAllServices } from '../api/serviceApi';
import { getAllAnnouncements } from '../api/announcementApi';
import CommunityCard from '../components/CommunityCard';
import toast from 'react-hot-toast';

const Communities = () => {
  const { isAdmin } = useAuth();
  const navigate = useNavigate();
  const [community, setCommunity] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showEditModal, setShowEditModal] = useState(false);
  const [stats, setStats] = useState({
    totalEvents: 0,
    totalServices: 0,
    totalAnnouncements: 0
  });
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    city: '',
    area: '',
    pin: ''
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchCommunity();
    fetchStats();
  }, []);

  const fetchCommunity = async () => {
    try {
      setLoading(true);
      const data = await getCommunity();
      setCommunity(data);
      setFormData({
        name: data.name || '',
        description: data.description || '',
        city: data.city || '',
        area: data.area || '',
        pin: data.pin || ''
      });
    } catch (error) {
      toast.error('Failed to load community information');
      console.error('Error fetching community:', error);
    } finally {
      setLoading(false);
    }
  };

  const fetchStats = async () => {
    try {
      const [events, services, announcements] = await Promise.all([
        getAllEvents(),
        getAllServices(),
        getAllAnnouncements()
      ]);
      setStats({
        totalEvents: events.length || 0,
        totalServices: services.length || 0,
        totalAnnouncements: announcements.length || 0
      });
    } catch (error) {
      console.error('Error fetching stats:', error);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdateCommunity = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      await updateCommunity(formData);
      toast.success('Community information updated successfully!');
      setShowEditModal(false);
      await fetchCommunity();
      await fetchStats();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to update community');
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50">
        <div className="relative">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-slate-200"></div>
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-t-blue-600 border-r-transparent border-b-transparent border-l-transparent absolute top-0"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 pb-12">
        {community ? (
          <div className="space-y-6">
            {/* Statistics Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
              <div 
                onClick={() => navigate('/members')}
                className="relative bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 p-2.5 group overflow-hidden cursor-pointer"
              >
                <div className="absolute inset-0 bg-linear-to-br from-blue-500 to-blue-600 opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="p-1.5 rounded-lg bg-linear-to-br from-blue-500 to-blue-600 shadow-sm transform group-hover:scale-110 transition-all duration-300">
                      <FiUsers className="w-3.5 h-3.5 text-white" />
                    </div>
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                      {community.members_count || 0}
                    </p>
                    <p className="text-[9px] font-semibold text-gray-600 uppercase tracking-wide">
                      Total Members
                    </p>
                  </div>
                  <div className="mt-1.5 h-0.5 w-0 group-hover:w-full bg-linear-to-r from-blue-500 to-blue-600 rounded-full transition-all duration-500"></div>
                </div>
              </div>

              <div 
                onClick={() => navigate('/events')}
                className="relative bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 p-2.5 group overflow-hidden cursor-pointer"
              >
                <div className="absolute inset-0 bg-linear-to-br from-green-500 to-emerald-600 opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="p-1.5 rounded-lg bg-linear-to-br from-green-500 to-emerald-600 shadow-sm transform group-hover:scale-110 transition-all duration-300">
                      <FiCalendar className="w-3.5 h-3.5 text-white" />
                    </div>
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xl font-bold text-gray-900 group-hover:text-green-600 transition-colors duration-300">
                      {stats.totalEvents}
                    </p>
                    <p className="text-[9px] font-semibold text-gray-600 uppercase tracking-wide">
                      Events Organized
                    </p>
                  </div>
                  <div className="mt-1.5 h-0.5 w-0 group-hover:w-full bg-linear-to-r from-green-500 to-emerald-600 rounded-full transition-all duration-500"></div>
                </div>
              </div>

              <div 
                onClick={() => navigate('/services')}
                className="relative bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 p-2.5 group overflow-hidden cursor-pointer"
              >
                <div className="absolute inset-0 bg-linear-to-br from-purple-500 to-violet-600 opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="p-1.5 rounded-lg bg-linear-to-br from-purple-500 to-violet-600 shadow-sm transform group-hover:scale-110 transition-all duration-300">
                      <FiBriefcase className="w-3.5 h-3.5 text-white" />
                    </div>
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors duration-300">
                      {stats.totalServices}
                    </p>
                    <p className="text-[9px] font-semibold text-gray-600 uppercase tracking-wide">
                      Services Shared
                    </p>
                  </div>
                  <div className="mt-1.5 h-0.5 w-0 group-hover:w-full bg-linear-to-r from-purple-500 to-violet-600 rounded-full transition-all duration-500"></div>
                </div>
              </div>

              <div 
                onClick={() => navigate('/announcements')}
                className="relative bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 p-2.5 group overflow-hidden cursor-pointer"
              >
                <div className="absolute inset-0 bg-linear-to-br from-orange-500 to-amber-600 opacity-0 group-hover:opacity-5 transition-opacity duration-300"></div>
                <div className="relative z-10">
                  <div className="flex items-center justify-between mb-1.5">
                    <div className="p-1.5 rounded-lg bg-linear-to-br from-orange-500 to-amber-600 shadow-sm transform group-hover:scale-110 transition-all duration-300">
                      <FiBell className="w-3.5 h-3.5 text-white" />
                    </div>
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors duration-300">
                      {stats.totalAnnouncements}
                    </p>
                    <p className="text-[9px] font-semibold text-gray-600 uppercase tracking-wide">
                      Announcements Made
                    </p>
                  </div>
                  <div className="mt-1.5 h-0.5 w-0 group-hover:w-full bg-linear-to-r from-orange-500 to-amber-600 rounded-full transition-all duration-500"></div>
                </div>
              </div>
            </div>

            {/* Community Info Card */}
            <CommunityCard 
              community={community} 
              isAdmin={isAdmin}
              onEdit={() => setShowEditModal(true)}
            />
          </div>
        ) : (
          <div className="bg-white rounded-2xl shadow-lg p-16 text-center border border-slate-200">
            <div className="w-24 h-24 bg-linear-to-br from-slate-100 to-slate-200 rounded-full flex items-center justify-center mx-auto mb-6 shadow-inner">
              <FiUsers className="w-12 h-12 text-slate-400" />
            </div>
            <h3 className="text-2xl font-bold text-slate-900 mb-3">
              No Community Information
            </h3>
            <p className="text-slate-600 text-lg">
              Community details are not available at the moment.
            </p>
          </div>
        )}
      </div>

      {/* Edit Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-2.5 flex items-center justify-between">
              <h2 className="text-base font-bold text-gray-900">
                Edit Community Information
              </h2>
              <button
                onClick={() => setShowEditModal(false)}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <FiX className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            <form onSubmit={handleUpdateCommunity} className="p-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Community Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter community name"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Description *
                </label>
                <textarea
                  name="description"
                  value={formData.description}
                  onChange={handleInputChange}
                  required
                  rows="4"
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Describe your community..."
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    City *
                  </label>
                  <input
                    type="text"
                    name="city"
                    value={formData.city}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Springfield"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">
                    Area *
                  </label>
                  <input
                    type="text"
                    name="area"
                    value={formData.area}
                    onChange={handleInputChange}
                    required
                    className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="e.g., Downtown"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  PIN Code *
                </label>
                <input
                  type="text"
                  name="pin"
                  value={formData.pin}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., 110001"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-1.5"
              >
                {submitting ? (
                  <>
                    <div className="animate-spin rounded-full h-3.5 w-3.5 border-b-2 border-white"></div>
                    <span>Updating...</span>
                  </>
                ) : (
                  <>
                    <FiEdit2 className="w-3.5 h-3.5" />
                    <span>Update Information</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Communities;