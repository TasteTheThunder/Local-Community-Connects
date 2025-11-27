import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { FiBell, FiPlus, FiX, FiUser, FiCalendar, FiAlertCircle, FiEdit2, FiTrash2, FiFilter } from 'react-icons/fi';
import { getAllAnnouncements, createAnnouncement, updateAnnouncement, deleteAnnouncement } from '../api/announcementApi';
import AnnouncementCard from '../components/AnnouncementCard';
import toast from 'react-hot-toast';

const Announcements = () => {
  const { user, isAdmin } = useAuth();
  const [announcements, setAnnouncements] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedAnnouncement, setSelectedAnnouncement] = useState(null);
  const [editingAnnouncement, setEditingAnnouncement] = useState(null);
  const [filter, setFilter] = useState('all'); // all, active, archived
  const [formData, setFormData] = useState({
    title: '',
    content: '',
    expires_at: '',
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchAnnouncements();
  }, []);

  const fetchAnnouncements = async () => {
    try {
      setLoading(true);
      const data = await getAllAnnouncements();
      console.log('Fetched announcements:', data); // Debug log
      // Sort by creation date (newest first)
      const sorted = data.sort((a, b) => new Date(b.publish_date) - new Date(a.publish_date));
      setAnnouncements(sorted);
    } catch (error) {
      toast.error('Failed to load announcements');
      console.error('Error fetching announcements:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreateAnnouncement = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await createAnnouncement({
        ...formData,
        created_by: user.user_id,
      });

      toast.success('Announcement created successfully!');
      setShowCreateModal(false);
      setFormData({ title: '', content: '', expires_at: '' });
      fetchAnnouncements();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to create announcement');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditAnnouncement = (announcement) => {
    setEditingAnnouncement(announcement);
    setFormData({
      title: announcement.title,
      content: announcement.content,
      expires_at: announcement.expiry_date ? announcement.expiry_date.split('.')[0] : '',
    });
    setShowEditModal(true);
  };

  const handleUpdateAnnouncement = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const response = await updateAnnouncement(editingAnnouncement.announcement_id, {
        title: formData.title,
        content: formData.content,
        expires_at: formData.expires_at || null,
      });

      toast.success('Announcement updated successfully!');
      setShowEditModal(false);
      setEditingAnnouncement(null);
      setFormData({ title: '', content: '', expires_at: '' });
      fetchAnnouncements();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to update announcement');
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteAnnouncement = async (announcementId) => {
    if (!window.confirm('Are you sure you want to delete this announcement?')) {
      return;
    }

    try {
      await deleteAnnouncement(announcementId);
      toast.success('Announcement deleted successfully!');
      fetchAnnouncements();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to delete announcement');
    }
  };

  const handleViewDetails = (announcement) => {
    console.log('Viewing announcement:', announcement); // Debug log
    setSelectedAnnouncement(announcement);
    setShowDetailModal(true);
  };

  // Separate active and expired announcements
  const now = new Date();
  const activeAnnouncements = announcements.filter(
    (a) => !a.expiry_date || new Date(a.expiry_date) > now
  );
  const expiredAnnouncements = announcements.filter(
    (a) => a.expiry_date && new Date(a.expiry_date) <= now
  );

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-50 via-blue-50 to-purple-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Unified Control Bar */}
      <div className="pt-4 pb-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/80 backdrop-blur-xl rounded-xl p-3 border border-gray-200/50 shadow-lg">
            {/* Top Row: Title and Action */}
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-200/50">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-linear-to-br from-emerald-500 via-teal-500 to-cyan-600 rounded-lg shadow-md">
                  <FiBell className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h1 className="text-base font-bold text-gray-900">Community Announcements</h1>
                  <p className="text-xs text-gray-500">Stay updated with the latest news and updates</p>
                </div>
              </div>
              {isAdmin && (
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="px-3.5 py-1.5 bg-linear-to-r from-emerald-500 to-teal-600 text-white rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 font-semibold text-sm flex items-center gap-2 shadow-md hover:shadow-lg hover:-translate-y-0.5"
                >
                  <FiPlus className="w-4 h-4" />
                  <span>New Announcement</span>
                </button>
              )}
            </div>
            
            {/* Bottom Row: Filters */}
            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-orange-50 rounded-lg border border-orange-200">
                <FiFilter className="w-3 h-3 text-orange-600" />
                <span className="text-xs font-semibold text-orange-700">Filters</span>
              </div>
              
              {/* Filter Dropdown */}
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-linear-to-r from-red-50 to-orange-50 rounded-lg border border-red-200/50">
                <label className="text-xs font-semibold text-gray-700">Status</label>
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="px-2 py-0.5 text-xs font-medium border-0 bg-white rounded-md focus:ring-2 focus:ring-orange-400 shadow-sm hover:shadow transition-all cursor-pointer text-gray-800"
                >
                  <option value="all">All</option>
                  <option value="active">Active</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Announcements Display */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Active Announcements */}
        {(filter === 'all' || filter === 'active') && (
          <>
            {activeAnnouncements.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
                {activeAnnouncements.map((announcement) => (
                  <AnnouncementCard
                    key={announcement.announcement_id}
                    announcement={announcement}
                    isAdmin={isAdmin}
                    onClick={handleViewDetails}
                    onEdit={handleEditAnnouncement}
                    onDelete={handleDeleteAnnouncement}
                  />
                ))}
              </div>
            ) : (
              <div className="bg-white rounded-xl shadow-md p-12 text-center">
                <FiBell className="w-16 h-16 text-gray-400 mx-auto mb-4" />
                <h3 className="text-2xl font-bold text-gray-900 mb-2">
                  No active announcements
                </h3>
                <p className="text-gray-600 mb-6">
                  {isAdmin
                    ? 'Create your first announcement to keep the community informed.'
                    : 'Check back later for community updates.'}
                </p>
                {isAdmin && (
                  <button
                    onClick={() => setShowCreateModal(true)}
                    className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                  >
                    Create Announcement
                  </button>
                )}
              </div>
            )}
          </>
        )}

        {/* Archived Announcements */}
        {(filter === 'all' || filter === 'archived') && expiredAnnouncements.length > 0 && (
          <div className={filter === 'all' ? 'mt-12' : ''}>
            <h2 className="text-2xl font-bold text-gray-500 mb-6">
              Archived Announcements
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
              {expiredAnnouncements.map((announcement) => (
                <AnnouncementCard
                  key={announcement.announcement_id}
                  announcement={announcement}
                  isAdmin={isAdmin}
                  onClick={handleViewDetails}
                  onEdit={handleEditAnnouncement}
                  onDelete={handleDeleteAnnouncement}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Create Announcement Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-2.5 flex items-center justify-between">
              <h2 className="text-base font-bold text-gray-900">
                Create Announcement
              </h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <FiX className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            <form onSubmit={handleCreateAnnouncement} className="p-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter announcement title"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Content *
                </label>
                <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                  required
                  rows="4"
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Write your announcement..."
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Expiration Date (Optional)
                </label>
                <input
                  type="datetime-local"
                  name="expires_at"
                  value={formData.expires_at}
                  onChange={handleInputChange}
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-[10px] text-gray-500 mt-0.5">
                  Leave blank for announcements that never expire
                </p>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-1.5"
              >
                {submitting ? (
                  <>
                    <div className="animate-spin rounded-full h-3.5 w-3.5 border-b-2 border-white"></div>
                    <span>Creating...</span>
                  </>
                ) : (
                  <>
                    <FiPlus className="w-3.5 h-3.5" />
                    <span>Create Announcement</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Edit Announcement Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-2.5 flex items-center justify-between">
              <h2 className="text-base font-bold text-gray-900">
                Edit Announcement
              </h2>
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setEditingAnnouncement(null);
                  setFormData({ title: '', content: '', expires_at: '' });
                }}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <FiX className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            <form onSubmit={handleUpdateAnnouncement} className="p-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Title *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter announcement title"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Content *
                </label>
                <textarea
                  name="content"
                  value={formData.content}
                  onChange={handleInputChange}
                  required
                  rows="4"
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Write your announcement..."
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Expiration Date (Optional)
                </label>
                <input
                  type="datetime-local"
                  name="expires_at"
                  value={formData.expires_at}
                  onChange={handleInputChange}
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
                <p className="text-[10px] text-gray-500 mt-0.5">
                  Leave blank for announcements that never expire
                </p>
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
                  <span>Update Announcement</span>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Announcement Detail Modal */}
      {showDetailModal && selectedAnnouncement && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" style={{ zIndex: 9999 }}>
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            {/* Header with Gradient - Purple/Indigo theme */}
            <div className="relative h-24 bg-linear-to-r from-purple-500 to-indigo-600 flex items-center justify-center">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative z-10">
                <div className="mx-auto mb-1.5">
                  <div className="text-5xl">📢</div>
                </div>
                <div className="flex items-center justify-center">
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                    selectedAnnouncement.expiry_date && new Date(selectedAnnouncement.expiry_date) < new Date()
                      ? 'bg-gray-200 text-gray-700'
                      : 'bg-white/20 backdrop-blur-sm text-white'
                  }`}>
                    {selectedAnnouncement.expiry_date && new Date(selectedAnnouncement.expiry_date) < new Date() 
                      ? 'EXPIRED ANNOUNCEMENT' 
                      : 'IMPORTANT ANNOUNCEMENT'}
                  </span>
                </div>
              </div>
              <button
                onClick={() => {
                  setShowDetailModal(false);
                  setSelectedAnnouncement(null);
                }}
                className="absolute top-2 right-2 p-1 bg-white/20 backdrop-blur-sm hover:bg-white/30 rounded-lg transition-colors z-20"
              >
                <FiX className="w-4 h-4 text-white" />
              </button>
            </div>

            <div className="p-4 space-y-3">
              {/* Title */}
              <div>
                <h3 className="text-lg font-bold text-gray-900 mb-0.5">
                  {selectedAnnouncement?.title || 'Untitled'}
                </h3>
              </div>

              {/* Metadata */}
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-gray-600 pb-2 border-b">
                <div className="flex items-center space-x-1">
                  <FiUser className="w-3 h-3 text-purple-600" />
                  <span className="font-medium">Posted by Admin</span>
                </div>
                {selectedAnnouncement.publish_date && (
                  <>
                    <span>•</span>
                    <div className="flex items-center space-x-1">
                      <FiCalendar className="w-3 h-3 text-purple-600" />
                      <span>
                        {(() => {
                          try {
                            const date = new Date(selectedAnnouncement.publish_date);
                            return date.toLocaleDateString('en-US', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            });
                          } catch (e) {
                            return 'Invalid date';
                          }
                        })()}
                      </span>
                    </div>
                  </>
                )}
                {selectedAnnouncement.expiry_date && (() => {
                  try {
                    const expiryDate = new Date(selectedAnnouncement.expiry_date);
                    const isExpired = expiryDate < new Date();
                    return (
                      <>
                        <span>•</span>
                        <div className={`flex items-center space-x-1 ${
                          isExpired ? 'text-gray-500' : 'text-indigo-600 font-semibold'
                        }`}>
                          <FiAlertCircle className="w-3 h-3" />
                          <span>
                            {isExpired
                              ? `Expired ${expiryDate.toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric'
                                })}`
                              : `Expires ${expiryDate.toLocaleDateString('en-US', {
                                  month: 'short',
                                  day: 'numeric'
                                })}`
                            }
                          </span>
                        </div>
                      </>
                    );
                  } catch (e) {
                    return null;
                  }
                })()}
              </div>

              {/* Content */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-1">Announcement Details</h4>
                <div className="bg-purple-50 border-l-4 border-purple-500 p-3 rounded-r-lg">
                  <p className="text-gray-700 leading-relaxed whitespace-pre-wrap text-xs">
                    {selectedAnnouncement?.content || 'No content available'}
                  </p>
                </div>
              </div>

              {/* Expiry Status Box */}
              {selectedAnnouncement.expiry_date && (() => {
                try {
                  const expiryDate = new Date(selectedAnnouncement.expiry_date);
                  const isExpired = expiryDate < new Date();
                  
                  if (isExpired) {
                    return (
                      <div className="flex items-center justify-center space-x-1.5 text-gray-600 text-xs font-semibold bg-gray-50 px-3 py-2 rounded-lg border border-gray-200">
                        <FiAlertCircle className="w-4 h-4" />
                        <span>This announcement has expired</span>
                      </div>
                    );
                  } else {
                    return (
                      <div className="bg-linear-to-r from-purple-50 to-indigo-50 border border-purple-200 rounded-lg p-2.5">
                        <div className="flex items-center space-x-1.5 text-purple-700">
                          <FiAlertCircle className="w-3.5 h-3.5" />
                          <span className="font-semibold text-xs">
                            Valid until {expiryDate.toLocaleDateString('en-US', {
                              weekday: 'long',
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric'
                            })}
                          </span>
                        </div>
                      </div>
                    );
                  }
                } catch (e) {
                  return null;
                }
              })()}

              {/* Admin Actions */}
              {isAdmin && (
                <div className="flex items-center space-x-2 pt-2 border-t">
                  <button
                    onClick={() => {
                      setShowDetailModal(false);
                      handleEditAnnouncement(selectedAnnouncement);
                    }}
                    className="flex-1 px-3 py-1.5 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center space-x-1.5"
                  >
                    <FiEdit2 className="w-3.5 h-3.5" />
                    <span>Edit Announcement</span>
                  </button>
                  <button
                    onClick={() => {
                      setShowDetailModal(false);
                      handleDeleteAnnouncement(selectedAnnouncement.announcement_id);
                    }}
                    className="flex-1 px-3 py-1.5 text-xs bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold flex items-center justify-center space-x-1.5"
                  >
                    <FiTrash2 className="w-3.5 h-3.5" />
                    <span>Delete Announcement</span>
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Announcements;
