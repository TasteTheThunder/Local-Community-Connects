import api from './axiosConfig';

// ==================== Announcement Operations ====================

/**
 * Create a new announcement (admin only)
 * @param {Object} announcementData - { title, content, priority? }
 * @returns {Promise} Created announcement object
 */
export const createAnnouncement = async (announcementData) => {
  const response = await api.post('/announcements/', announcementData);
  return response.data;
};

/**
 * Get all announcements
 * @returns {Promise} Array of announcements
 */
export const getAllAnnouncements = async () => {
  const response = await api.get('/announcements/');
  return response.data;
};

/**
 * Get a single announcement by ID
 * @param {number} announcementId - Announcement ID
 * @returns {Promise} Announcement object
 */
export const getAnnouncementById = async (announcementId) => {
  const response = await api.get(`/announcements/${announcementId}`);
  return response.data;
};

/**
 * Update an announcement (admin only)
 * @param {number} announcementId - Announcement ID
 * @param {Object} announcementData - Updated announcement data
 * @returns {Promise} Updated announcement object
 */
export const updateAnnouncement = async (announcementId, announcementData) => {
  const response = await api.put(`/announcements/${announcementId}`, announcementData);
  return response.data;
};

/**
 * Delete an announcement (admin only)
 * @param {number} announcementId - Announcement ID
 * @returns {Promise} Success message
 */
export const deleteAnnouncement = async (announcementId) => {
  const response = await api.delete(`/announcements/${announcementId}`);
  return response.data;
};

export default {
  createAnnouncement,
  getAllAnnouncements,
  getAnnouncementById,
  updateAnnouncement,
  deleteAnnouncement,
};
