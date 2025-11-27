import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { FiBriefcase, FiPlus, FiFilter, FiX, FiMapPin, FiClock, FiUser, FiCheckCircle, FiEdit2, FiTrash2 } from 'react-icons/fi';
import { 
  getAllServices, 
  createService, 
  updateService, 
  deleteService, 
  joinService, 
  leaveService, 
  acceptService 
} from '../api/serviceApi';
import ServiceCard from '../components/ServiceCard';
import toast from 'react-hot-toast';

const Services = () => {
  const { user } = useAuth();
  const [services, setServices] = useState([]);
  const [filteredServices, setFilteredServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showEditModal, setShowEditModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedService, setSelectedService] = useState(null);
  const [editingService, setEditingService] = useState(null);
  const [filter, setFilter] = useState('all'); // all, request, offer, open, in_progress, completed
  const [typeFilter, setTypeFilter] = useState('all'); // all, request, offer
  const [statusFilter, setStatusFilter] = useState('all'); // all, open, in_progress, completed
  const [formData, setFormData] = useState({
    service_type: 'request',
    title: '',
    description: '',
    location: '',
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchServices();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [typeFilter, statusFilter, services]);

  const fetchServices = async () => {
    try {
      setLoading(true);
      const data = await getAllServices();
      setServices(data);
    } catch (error) {
      toast.error('Failed to load services');
      console.error('Error fetching services:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...services];

    // Apply type filter (backend uses 'requested' and 'offered')
    if (typeFilter !== 'all') {
      const backendType = typeFilter === 'request' ? 'requested' : 'offered';
      filtered = filtered.filter((service) => service.service_type === backendType);
    }

    // Apply status filter (backend uses 'pending' and 'completed')
    if (statusFilter !== 'all') {
      if (statusFilter === 'open') {
        filtered = filtered.filter((service) => service.status === 'pending');
      } else if (statusFilter === 'completed') {
        filtered = filtered.filter((service) => service.status === 'completed');
      }
    }

    // Sort by creation date (newest first)
    filtered.sort((a, b) => new Date(b.request_date) - new Date(a.request_date));
    setFilteredServices(filtered);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreateService = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      // Backend expects 'requested' or 'offered', not 'request' or 'offer'
      const backendType = formData.service_type === 'request' ? 'requested' : 'offered';
      
      await createService({
        title: formData.title,
        description: formData.description,
        service_type: backendType,
        location: formData.location || '',
      });

      toast.success(
        `Service ${formData.service_type === 'request' ? 'request' : 'offer'} created successfully!`
      );
      setShowCreateModal(false);
      setFormData({ service_type: 'request', title: '', description: '', location: '' });
      fetchServices();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to create service');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditService = async (service) => {
    setEditingService(service);
    setFormData({
      service_type: service.service_type === 'requested' ? 'request' : 'offer',
      title: service.title,
      description: service.description || '',
      location: service.location || '',
    });
    setShowEditModal(true);
  };

  const handleUpdateService = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const backendType = formData.service_type === 'request' ? 'requested' : 'offered';
      const serviceData = {
        ...formData,
        service_type: backendType,
      };

      await updateService(editingService.service_id, serviceData);
      toast.success('Service updated successfully!');
      setShowEditModal(false);
      setEditingService(null);
      setFormData({ service_type: 'request', title: '', description: '', location: '' });
      fetchServices();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to update service');
      console.error('Error updating service:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleDeleteService = async (serviceId) => {
    if (!window.confirm('Are you sure you want to delete this service?')) {
      return;
    }

    try {
      await deleteService(serviceId);
      toast.success('Service deleted successfully!');
      fetchServices();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to delete service');
    }
  };

  const handleJoinService = async (serviceId) => {
    try {
      const result = await joinService(serviceId);
      toast.success(result.message || 'Successfully joined service!');
      fetchServices();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to join service');
    }
  };

  const handleLeaveService = async (serviceId) => {
    try {
      const result = await leaveService(serviceId);
      toast.success(result.message || 'Successfully left service!');
      fetchServices();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to leave service');
    }
  };

  const handleAcceptService = async (serviceId) => {
    try {
      const result = await acceptService(serviceId);
      toast.success(result.message || 'Service accepted successfully!');
      fetchServices();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to accept service');
    }
  };

  const handleViewDetails = (service) => {
    setSelectedService(service);
    setShowDetailModal(true);
  };

  const typeButtons = [
    { value: 'all', label: 'All' },
    { value: 'request', label: 'Requests' },
    { value: 'offer', label: 'Offers' },
  ];

  const statusButtons = [
    { value: 'all', label: 'All Status' },
    { value: 'open', label: 'Open' },
    { value: 'in_progress', label: 'In Progress' },
    { value: 'completed', label: 'Completed' },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-50 via-blue-50 to-purple-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Unified Control Bar */}
      <div className="pt-4 pb-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/80 backdrop-blur-xl rounded-xl p-3 border border-gray-200/50 shadow-lg">
            {/* Top Row: Title & Action */}
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-200/50">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-linear-to-br from-emerald-500 via-teal-500 to-cyan-600 rounded-lg shadow-md">
                  <FiBriefcase className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h1 className="text-base font-bold text-gray-900">Community Services</h1>
                  <p className="text-xs text-gray-500">Discover and share local services</p>
                </div>
              </div>
              <button
                onClick={() => setShowCreateModal(true)}
                className="px-3.5 py-1.5 bg-linear-to-r from-emerald-500 to-teal-600 text-white rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 font-semibold text-sm flex items-center gap-2 shadow-md hover:shadow-lg hover:-translate-y-0.5"
              >
                <FiPlus className="w-4 h-4" />
                <span>Post Service</span>
              </button>
            </div>
            
            {/* Bottom Row: Filters */}
            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-orange-50 rounded-lg border border-orange-200">
                <FiFilter className="w-3 h-3 text-orange-600" />
                <span className="text-xs font-semibold text-orange-700">Filters</span>
              </div>
              
              {/* Type Filter */}
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-linear-to-r from-red-50 to-orange-50 rounded-lg border border-red-200/50">
                <label className="text-xs font-semibold text-gray-700">Type</label>
                <select
                  value={typeFilter}
                  onChange={(e) => setTypeFilter(e.target.value)}
                  className="px-2 py-0.5 text-xs font-medium border-0 bg-white rounded-md focus:ring-2 focus:ring-orange-400 shadow-sm hover:shadow transition-all cursor-pointer text-gray-800"
                >
                  {typeButtons.map((btn) => (
                    <option key={btn.value} value={btn.value}>
                      {btn.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Status Filter */}
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-linear-to-r from-orange-50 to-amber-50 rounded-lg border border-orange-200/50">
                <label className="text-xs font-semibold text-gray-700">Status</label>
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="px-2 py-0.5 text-xs font-medium border-0 bg-white rounded-md focus:ring-2 focus:ring-teal-400 shadow-sm hover:shadow transition-all cursor-pointer text-gray-800"
                >
                  {statusButtons.map((btn) => (
                    <option key={btn.value} value={btn.value}>
                      {btn.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services Grid */}
      <div className="pb-8 pt-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredServices.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-2">
              {filteredServices.map((service) => (
                <ServiceCard
                  key={service.service_id}
                  service={service}
                  isRequester={service.requester_id === user?.user_id}
                  isProvider={service.provider_id === user?.user_id}
                  currentUserId={user?.user_id}
                  onClick={handleViewDetails}
                  onEdit={handleEditService}
                  onDelete={handleDeleteService}
                  onJoin={handleJoinService}
                  onLeave={handleLeaveService}
                  onAccept={handleAcceptService}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-xl shadow-md p-12 text-center">
              <FiBriefcase className="w-16 h-16 text-gray-400 mx-auto mb-4" />
              <h3 className="text-2xl font-bold text-gray-900 mb-2">
                No services found
              </h3>
              <p className="text-gray-600 mb-6">
                No services match your filters. Be the first to post!
              </p>
              <button
                onClick={() => setShowCreateModal(true)}
                className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Post a Service
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Create Service Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-2.5 flex items-center justify-between">
              <h2 className="text-base font-bold text-gray-900">
                Post a Service
              </h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <FiX className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            <form onSubmit={handleCreateService} className="p-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Service Type *
                </label>
                <select
                  name="service_type"
                  value={formData.service_type}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="request">Request Help</option>
                  <option value="offer">Offer Service</option>
                </select>
              </div>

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
                  placeholder={
                    formData.service_type === 'request'
                      ? 'e.g., Need help moving furniture'
                      : 'e.g., Offering tutoring services'
                  }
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
                  rows="3"
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Provide details about your service..."
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Community Center, Park Avenue"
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
                    <span>Posting...</span>
                  </>
                ) : (
                  <>
                    <FiPlus className="w-3.5 h-3.5" />
                    <span>Post Service</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Edit Service Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-2.5 flex items-center justify-between">
              <h2 className="text-base font-bold text-gray-900">
                Edit Service
              </h2>
              <button
                onClick={() => {
                  setShowEditModal(false);
                  setEditingService(null);
                  setFormData({ service_type: 'request', title: '', description: '', location: '' });
                }}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <FiX className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            <form onSubmit={handleUpdateService} className="p-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Service Type *
                </label>
                <select
                  name="service_type"
                  value={formData.service_type}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="request">Request Help</option>
                  <option value="offer">Offer Service</option>
                </select>
              </div>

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
                  placeholder={
                    formData.service_type === 'request'
                      ? 'e.g., Need help moving furniture'
                      : 'e.g., Offering tutoring services'
                  }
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
                  rows="3"
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                  placeholder="Provide details about your service..."
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Location
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="e.g., Community Center, Park Avenue"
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
                    <span>Update Service</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Service Detail Modal */}
      {showDetailModal && selectedService && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" style={{ zIndex: 9999 }}>
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            {/* Header with Gradient */}
            <div className="relative h-24 bg-linear-to-r from-purple-500 to-indigo-600 flex items-center justify-center">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative z-10">
                <div className="mx-auto mb-1.5">
                  <div className="text-5xl">
                    {selectedService.service_type === 'requested' ? '🙋' : '🤝'}
                  </div>
                </div>
                <div className="flex items-center justify-center space-x-1.5">
                  <span className="inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold bg-white/20 backdrop-blur-sm text-white">
                    {selectedService.service_type === 'requested' ? 'NEED HELP' : 'OFFERING HELP'}
                  </span>
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                    selectedService.status === 'completed'
                      ? 'bg-white/90 text-purple-700'
                      : 'bg-white/20 backdrop-blur-sm text-white'
                  }`}>
                    {selectedService.status === 'completed' ? 'COMPLETED' : 'OPEN'}
                  </span>
                </div>
              </div>
              <button
                onClick={() => {
                  setShowDetailModal(false);
                  setSelectedService(null);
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
                  {selectedService.title}
                </h3>
              </div>

              {/* Metadata */}
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-gray-600 pb-2 border-b">
                {selectedService.location && (
                  <>
                    <div className="flex items-center space-x-1">
                      <FiMapPin className="w-3 h-3 text-red-500" />
                      <span className="font-medium">{selectedService.location}</span>
                    </div>
                    <span>•</span>
                  </>
                )}
                <div className="flex items-center space-x-1">
                  <FiClock className="w-3 h-3 text-purple-600" />
                  <span>
                    Posted {new Date(selectedService.request_date).toLocaleDateString('en-US', {
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
                {selectedService.provider_id && (
                  <>
                    <span>•</span>
                    <div className="flex items-center space-x-1">
                      <FiUser className="w-3 h-3 text-purple-600" />
                      <span className="text-purple-600 font-semibold">Provider Assigned</span>
                    </div>
                  </>
                )}
              </div>

              {/* Description */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-1">About this Service</h4>
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap text-xs">
                  {selectedService.description || 'No description provided'}
                </p>
              </div>

              {/* Requester/Provider Badge */}
              {selectedService.requester_id === user?.user_id && (
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-2.5">
                  <div className="flex items-center space-x-1.5 text-purple-700">
                    <FiBriefcase className="w-3.5 h-3.5" />
                    <span className="font-semibold text-xs">
                      {selectedService.service_type === 'requested'
                        ? "You're requesting this service"
                        : "You're offering this service"}
                    </span>
                  </div>
                </div>
              )}

              {/* Provider Badge */}
              {selectedService.provider_id === user?.user_id && selectedService.requester_id !== user?.user_id && (
                <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-2.5">
                  <div className="flex items-center space-x-1.5 text-indigo-700">
                    <FiCheckCircle className="w-3.5 h-3.5" />
                    <span className="font-semibold text-xs">You're providing this service</span>
                  </div>
                </div>
              )}

              {/* Actions */}
              {selectedService.status === 'pending' && (
                <div className="flex flex-wrap items-center gap-2 pt-2 border-t">
                  {/* Requester Actions - Only show if no provider assigned */}
                  {selectedService.requester_id === user?.user_id && !selectedService.provider_id ? (
                    <>
                      <button
                        onClick={() => {
                          setShowDetailModal(false);
                          handleEditService(selectedService);
                        }}
                        className="flex-1 px-3 py-1.5 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center space-x-1.5"
                      >
                        <FiEdit2 className="w-3.5 h-3.5" />
                        <span>Edit Service</span>
                      </button>
                      <button
                        onClick={() => {
                          setShowDetailModal(false);
                          handleDeleteService(selectedService.service_id);
                        }}
                        className="flex-1 px-3 py-1.5 text-xs bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold flex items-center justify-center space-x-1.5"
                      >
                        <FiTrash2 className="w-3.5 h-3.5" />
                        <span>Delete Service</span>
                      </button>
                    </>
                  ) : selectedService.requester_id !== user?.user_id && (
                    <>
                      {/* Provider can join requested service */}
                      {selectedService.service_type === 'requested' && !selectedService.provider_id && (
                        <button
                          onClick={() => {
                            setShowDetailModal(false);
                            handleJoinService(selectedService.service_id);
                          }}
                          className="w-full px-3 py-1.5 text-xs bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-all font-semibold flex items-center justify-center space-x-1.5"
                        >
                          <FiUser className="w-3.5 h-3.5" />
                          <span>Provide Help</span>
                        </button>
                      )}

                      {/* User can accept offered service */}
                      {selectedService.service_type === 'offered' && (
                        <button
                          onClick={() => {
                            setShowDetailModal(false);
                            handleAcceptService(selectedService.service_id);
                          }}
                          className="w-full px-3 py-1.5 text-xs bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition-all font-semibold flex items-center justify-center space-x-1.5"
                        >
                          <FiCheckCircle className="w-3.5 h-3.5" />
                          <span>Accept Service</span>
                        </button>
                      )}

                      {/* Provider can withdraw */}
                      {selectedService.provider_id === user?.user_id && (
                        <button
                          onClick={() => {
                            setShowDetailModal(false);
                            handleLeaveService(selectedService.service_id);
                          }}
                          className="w-full px-3 py-1.5 text-xs bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors font-semibold border border-red-200 flex items-center justify-center space-x-1.5"
                        >
                          <FiX className="w-3.5 h-3.5" />
                          <span>Withdraw from Service</span>
                        </button>
                      )}
                    </>
                  )}
                </div>
              )}

              {/* Completed Status */}
              {selectedService.status === 'completed' && (
                <div className="flex items-center justify-center space-x-1.5 text-purple-600 text-xs font-semibold bg-purple-50 px-3 py-2 rounded-lg border border-purple-200">
                  <FiCheckCircle className="w-4 h-4" />
                  <span>This service has been completed</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Services;
