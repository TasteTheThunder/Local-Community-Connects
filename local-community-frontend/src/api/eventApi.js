import api from './axiosConfig';

// ==================== Event Operations ====================

/**
 * Create a new event
 * @param {Object} eventData - { title, description, event_date, location?, max_participants? }
 * @returns {Promise} Created event object
 */
export const createEvent = async (eventData) => {
  const response = await api.post('/events/', eventData);
  return response.data;
};

/**
 * Get all events with optional filters
 * @param {Object} filters - { community_id?, filter? ('joined' or 'not_joined') }
 * @returns {Promise} Array of events
 */
export const getAllEvents = async (filters = {}) => {
  const params = new URLSearchParams();
  if (filters.community_id) params.append('community_id', filters.community_id);
  if (filters.filter) params.append('filter', filters.filter);
  
  const response = await api.get(`/events/?${params.toString()}`);
  return response.data;
};

/**
 * Get a single event by ID
 * @param {number} eventId - Event ID
 * @returns {Promise} Event object
 */
export const getEventById = async (eventId) => {
  const response = await api.get(`/events/${eventId}`);
  return response.data;
};

/**
 * Update an event (creator or admin only)
 * @param {number} eventId - Event ID
 * @param {Object} eventData - Updated event data
 * @returns {Promise} Updated event object
 */
export const updateEvent = async (eventId, eventData) => {
  const response = await api.put(`/events/${eventId}`, eventData);
  return response.data;
};

/**
 * Delete an event (creator or admin only)
 * @param {number} eventId - Event ID
 * @returns {Promise} Success message
 */
export const deleteEvent = async (eventId) => {
  const response = await api.delete(`/events/${eventId}`);
  return response.data;
};

/**
 * Join an event
 * @param {number} eventId - Event ID
 * @returns {Promise} Updated event object
 */
export const joinEvent = async (eventId) => {
  const response = await api.post(`/events/${eventId}/join`);
  return response.data;
};

/**
 * Leave an event
 * @param {number} eventId - Event ID
 * @returns {Promise} Updated event object
 */
export const leaveEvent = async (eventId) => {
  const response = await api.post(`/events/${eventId}/leave`);
  return response.data;
};

export default {
  createEvent,
  getAllEvents,
  getEventById,
  updateEvent,
  deleteEvent,
  joinEvent,
  leaveEvent,
};
