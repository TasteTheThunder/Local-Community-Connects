import api from './axiosConfig';

// ==================== Community Operations ====================

/**
 * Get community information
 * @returns {Promise} Community object
 */
export const getCommunity = async () => {
  const response = await api.get('/community/');
  return response.data;
};

/**
 * Update community information (admin only)
 * @param {Object} communityData - { name?, description?, location?, rules? }
 * @returns {Promise} Updated community object
 */
export const updateCommunity = async (communityData) => {
  const response = await api.put('/community/', communityData);
  return response.data;
};

export default {
  getCommunity,
  updateCommunity,
};
