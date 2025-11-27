import api from './axiosConfig';

// ==================== Service Operations ====================

/**
 * Create a new service (request or offer)
 * @param {Object} serviceData - { title, description, service_type ('request' or 'offer'), category?, status? }
 * @returns {Promise} Created service object
 */
export const createService = async (serviceData) => {
  const response = await api.post('/services/', serviceData);
  return response.data;
};

/**
 * Get all services with optional filters
 * @param {Object} filters - { filter?, status? }
 * @returns {Promise} Array of services
 */
export const getAllServices = async (filters = {}) => {
  const params = new URLSearchParams();
  if (filters.filter) params.append('filter', filters.filter);
  if (filters.status) params.append('status', filters.status);
  
  const response = await api.get(`/services/?${params.toString()}`);
  return response.data;
};

/**
 * Get a single service by ID
 * @param {number} serviceId - Service ID
 * @returns {Promise} Service object
 */
export const getServiceById = async (serviceId) => {
  const response = await api.get(`/services/${serviceId}`);
  return response.data;
};

/**
 * Update a service (requester or admin only)
 * @param {number} serviceId - Service ID
 * @param {Object} serviceData - Updated service data
 * @returns {Promise} Updated service object
 */
export const updateService = async (serviceId, serviceData) => {
  const response = await api.put(`/services/${serviceId}`, serviceData);
  return response.data;
};

/**
 * Delete a service (requester or admin only)
 * @param {number} serviceId - Service ID
 * @returns {Promise} Success message
 */
export const deleteService = async (serviceId) => {
  const response = await api.delete(`/services/${serviceId}`);
  return response.data;
};

/**
 * Join a service (become provider)
 * @param {number} serviceId - Service ID
 * @returns {Promise} Updated service object
 */
export const joinService = async (serviceId) => {
  const response = await api.post(`/services/${serviceId}/join`);
  return response.data;
};

/**
 * Leave a service (withdraw as provider)
 * @param {number} serviceId - Service ID
 * @returns {Promise} Updated service object
 */
export const leaveService = async (serviceId) => {
  const response = await api.post(`/services/${serviceId}/leave`);
  return response.data;
};

/**
 * Accept an offered service
 * @param {number} serviceId - Service ID
 * @returns {Promise} Updated service object
 */
export const acceptService = async (serviceId) => {
  const response = await api.post(`/services/${serviceId}/accept`);
  return response.data;
};

export default {
  createService,
  getAllServices,
  getServiceById,
  updateService,
  deleteService,
  joinService,
  leaveService,
  acceptService,
};
