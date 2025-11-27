import api from './axiosConfig';

// ==================== Authentication ====================

/**
 * Sign up a new user
 * @param {Object} userData - { username, email, password, bio?, phone_number?, avatar_color? }
 * @returns {Promise} Response with user and access_token
 */
export const signup = async (userData) => {
  const response = await api.post('/users/signup', userData);
  return response.data;
};

/**
 * Sign in an existing user
 * @param {Object} credentials - { email, password }
 * @returns {Promise} Response with user and access_token
 */
export const signin = async (credentials) => {
  const response = await api.post('/users/signin', credentials);
  return response.data;
};

/**
 * Log out the current user
 * @returns {Promise} Success message
 */
export const logout = async () => {
  const response = await api.post('/users/logout');
  return response.data;
};

// ==================== User CRUD Operations ====================

/**
 * Get all users in the community
 * @returns {Promise} Array of users
 */
export const getAllUsers = async () => {
  const response = await api.get('/users/');
  return response.data;
};

/**
 * Get a single user by ID
 * @param {number} userId - User ID
 * @returns {Promise} User object
 */
export const getUserById = async (userId) => {
  const response = await api.get(`/users/${userId}`);
  return response.data;
};

/**
 * Update a user's profile
 * @param {number} userId - User ID
 * @param {Object} userData - Updated user data
 * @returns {Promise} Updated user object
 */
export const updateUser = async (userId, userData) => {
  const response = await api.put(`/users/${userId}`, userData);
  return response.data;
};

/**
 * Change user password
 * @param {Object} passwordData - { old_password, new_password }
 * @returns {Promise} Success message
 */
export const changePassword = async (passwordData) => {
  const response = await api.put('/users/change-password', passwordData);
  return response.data;
};

/**
 * Change a user's role (admin only)
 * @param {number} userId - User ID
 * @param {string} role - New role ('admin' or 'user')
 * @returns {Promise} Success message
 */
export const changeUserRole = async (userId, role) => {
  const response = await api.put(`/users/${userId}/role`, { role });
  return response.data;
};

/**
 * Delete a user (admin only)
 * @param {number} userId - User ID
 * @returns {Promise} Success message
 */
export const deleteUser = async (userId) => {
  const response = await api.delete(`/users/${userId}`);
  return response.data;
};

export default {
  signup,
  signin,
  logout,
  getAllUsers,
  getUserById,
  updateUser,
  changePassword,
  changeUserRole,
  deleteUser,
};
