import { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import {
  FiUser,
  FiMail,
  FiPhone,
  FiEdit2,
  FiX,
  FiLock,
  FiEye,
  FiEyeOff,
  FiSave,
  FiCalendar,
  FiShield,
} from 'react-icons/fi';
import { updateUser, changePassword } from '../api/userApi';
import { formatDate, getInitials } from '../utils/helpers';
import toast from 'react-hot-toast';

/**
 * Profile Page - Fully Dynamic with Backend Integration
 * 
 * Features Implemented:
 * ✅ Display user profile information (username, email, phone, bio, avatar)
 * ✅ Edit profile functionality (updates username, email, phone_number, bio)
 * ✅ Change password functionality with validation
 * ✅ Display user role (Admin/User badge)
 * ✅ Show community ID and member since date
 * ✅ Avatar with user initials and custom color
 * ✅ Modal forms for editing profile and changing password
 * ✅ Password visibility toggle for all password fields
 * ✅ Form validation and error handling
 * ✅ Loading states during API calls
 * ✅ Success/error toast notifications
 * 
 * Backend API Endpoints Used:
 * - PUT /users/:userId - Update user profile
 * - PUT /users/change-password - Change user password
 */

const Profile = () => {
  const { user, updateUserData, isAdmin, loading } = useAuth();
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [editFormData, setEditFormData] = useState({
    username: user?.username || '',
    email: user?.email || '',
    phone_number: user?.phone_number || '',
    bio: user?.bio || '',
  });
  const [passwordData, setPasswordData] = useState({
    oldPassword: '',
    newPassword: '',
    confirmPassword: '',
  });
  const [showPasswords, setShowPasswords] = useState({
    old: false,
    new: false,
    confirm: false,
  });
  const [submitting, setSubmitting] = useState(false);

  const handleEditInputChange = (e) => {
    const { name, value } = e.target;
    setEditFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handlePasswordInputChange = (e) => {
    const { name, value } = e.target;
    setPasswordData((prev) => ({ ...prev, [name]: value }));
  };

  const handleUpdateProfile = async (e) => {
    e.preventDefault();
    
    if (!user?.user_id) {
      toast.error('User not found. Please log in again.');
      return;
    }
    
    setSubmitting(true);

    try {
      const response = await updateUser(user.user_id, editFormData);
      // Backend returns { message: '...', user: {...} }
      if (response.user) {
        updateUserData(response.user);
        toast.success(response.message || 'Profile updated successfully!');
      } else {
        updateUserData(response);
        toast.success('Profile updated successfully!');
      }
      setShowEditModal(false);
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to update profile');
    } finally {
      setSubmitting(false);
    }
  };

  const handleChangePassword = async (e) => {
    e.preventDefault();

    if (passwordData.newPassword !== passwordData.confirmPassword) {
      toast.error('New passwords do not match');
      return;
    }

    if (passwordData.newPassword.length < 6) {
      toast.error('Password must be at least 6 characters');
      return;
    }

    setSubmitting(true);

    try {
      const response = await changePassword({
        old_password: passwordData.oldPassword,
        new_password: passwordData.newPassword,
      });
      toast.success(response.message || 'Password changed successfully!');
      setShowPasswordModal(false);
      setPasswordData({ oldPassword: '', newPassword: '', confirmPassword: '' });
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to change password');
    } finally {
      setSubmitting(false);
    }
  };

  const togglePasswordVisibility = (field) => {
    setShowPasswords((prev) => ({ ...prev, [field]: !prev[field] }));
  };

  // Loading state
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-50 via-blue-50 to-purple-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  // User not found
  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-50 via-blue-50 to-purple-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">User not found</h2>
          <p className="text-gray-600">Please log in to view your profile.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Header */}
      <div className="relative bg-linear-to-br from-slate-800 via-slate-900 to-gray-900 text-white shadow-sm overflow-hidden">
        {/* Subtle Background Glow */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full filter blur-3xl"></div>
        </div>
        
        {/* Minimal Dot Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-5">
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-white/20 backdrop-blur-xl rounded-xl shadow-lg">
              <FiUser className="w-6 h-6" />
            </div>
            <div>
              <h1 className="text-xl sm:text-2xl font-bold tracking-tight">
                My Profile
              </h1>
              <p className="text-xs text-gray-300">
                Manage your account information and preferences
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Profile Content */}
      <div className="w-full py-4">
        <div className="grid md:grid-cols-3 gap-3">
          {/* Sidebar */}
          <div className="md:col-span-1">
            <div className="bg-white rounded-lg shadow-md p-4 text-center">
              {/* Avatar */}
              <div
                className="w-20 h-20 rounded-full mx-auto mb-3 flex items-center justify-center text-white text-2xl font-bold"
                style={{ backgroundColor: user?.avatar_color || '#3B82F6' }}
              >
                {getInitials(user?.username)}
              </div>

              <h2 className="text-lg font-bold text-gray-900 mb-0.5">
                {user?.username}
              </h2>
              <p className="text-sm text-gray-600 mb-3">{user?.email}</p>

              {isAdmin && (
                <span className="inline-flex items-center px-2.5 py-0.5 bg-purple-100 text-purple-700 rounded-full text-xs font-semibold mb-3">
                  <FiShield className="w-3 h-3 mr-1" />
                  Admin
                </span>
              )}

              <div className="space-y-2 mt-4">
                <button
                  onClick={() => {
                    setEditFormData({
                      username: user?.username || '',
                      email: user?.email || '',
                      phone_number: user?.phone_number || '',
                      bio: user?.bio || '',
                    });
                    setShowEditModal(true);
                  }}
                  className="w-full px-3 py-1.5 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-sm font-semibold flex items-center justify-center space-x-1.5"
                >
                  <FiEdit2 className="w-3.5 h-3.5" />
                  <span>Edit Profile</span>
                </button>

                <button
                  onClick={() => setShowPasswordModal(true)}
                  className="w-full px-3 py-1.5 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm font-semibold flex items-center justify-center space-x-1.5"
                >
                  <FiLock className="w-3.5 h-3.5" />
                  <span>Change Password</span>
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="md:col-span-2 space-y-3">
            {/* Personal Information */}
            <div className="bg-white rounded-lg shadow-md p-4">
              <h3 className="text-base font-bold text-gray-900 mb-3">
                Personal Information
              </h3>

              <div className="space-y-2.5">
                <div className="flex items-start space-x-2.5 p-2.5 bg-gray-50 rounded-lg">
                  <FiUser className="w-4 h-4 text-gray-600 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-xs text-gray-600 font-medium">Username</p>
                    <p className="text-sm text-gray-900">{user?.username}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-2.5 p-2.5 bg-gray-50 rounded-lg">
                  <FiMail className="w-4 h-4 text-gray-600 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-xs text-gray-600 font-medium">Email</p>
                    <p className="text-sm text-gray-900">{user?.email}</p>
                  </div>
                </div>

                <div className="flex items-start space-x-2.5 p-2.5 bg-gray-50 rounded-lg">
                  <FiPhone className="w-4 h-4 text-gray-600 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-xs text-gray-600 font-medium">Phone</p>
                    <p className="text-sm text-gray-900">{user?.phone_number || 'Not provided'}</p>
                  </div>
                </div>

                {user?.bio && (
                  <div className="flex items-start space-x-2.5 p-2.5 bg-gray-50 rounded-lg">
                    <FiUser className="w-4 h-4 text-gray-600 mt-0.5" />
                    <div className="flex-1">
                      <p className="text-xs text-gray-600 font-medium">Bio</p>
                      <p className="text-sm text-gray-900">{user.bio}</p>
                    </div>
                  </div>
                )}

                <div className="flex items-start space-x-2.5 p-2.5 bg-gray-50 rounded-lg">
                  <FiCalendar className="w-4 h-4 text-gray-600 mt-0.5" />
                  <div className="flex-1">
                    <p className="text-xs text-gray-600 font-medium">Member Since</p>
                    <p className="text-sm text-gray-900">{formatDate(user?.created_at)}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Account Information */}
            <div className="bg-white rounded-lg shadow-md p-4">
              <h3 className="text-base font-bold text-gray-900 mb-3">
                Account Details
              </h3>

              <div className="space-y-2.5">
                <div className="flex items-center justify-between p-2.5 bg-purple-50 rounded-lg">
                  <div className="flex items-center space-x-2.5">
                    <FiShield className="w-4 h-4 text-purple-600" />
                    <div>
                      <p className="text-xs text-gray-600 font-medium">Account Type</p>
                      <p className="text-sm text-gray-900 font-semibold">
                        {user?.role === 'admin' ? 'Administrator' : 'User'}
                      </p>
                    </div>
                  </div>
                  {isAdmin && (
                    <span className="px-2.5 py-0.5 bg-purple-600 text-white rounded-full text-[10px] font-semibold">
                      ADMIN
                    </span>
                  )}
                </div>

                <div className="flex items-start space-x-2.5 p-2.5 bg-blue-50 rounded-lg">
                  <FiCalendar className="w-4 h-4 text-blue-600 mt-0.5" />
                  <div>
                    <p className="text-xs text-gray-600 font-medium">Community Member</p>
                    <p className="text-sm text-gray-900">Community ID: {user?.community_id || 1}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Edit Profile Modal */}
      {showEditModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
            <div className="border-b border-gray-200 px-4 py-2.5 flex items-center justify-between">
              <h2 className="text-base font-bold text-gray-900">Edit Profile</h2>
              <button
                onClick={() => setShowEditModal(false)}
                className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <FiX className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            <form onSubmit={handleUpdateProfile} className="p-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  <FiUser className="inline w-3 h-3 mr-1" />
                  Username *
                </label>
                <input
                  type="text"
                  name="username"
                  value={editFormData.username}
                  onChange={handleEditInputChange}
                  required
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  <FiMail className="inline w-3 h-3 mr-1" />
                  Email *
                </label>
                <input
                  type="email"
                  name="email"
                  value={editFormData.email}
                  onChange={handleEditInputChange}
                  required
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  <FiPhone className="inline w-3 h-3 mr-1" />
                  Phone Number
                </label>
                <input
                  type="tel"
                  name="phone_number"
                  value={editFormData.phone_number}
                  onChange={handleEditInputChange}
                  placeholder="Enter your phone number"
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  <FiUser className="inline w-3 h-3 mr-1" />
                  Bio
                </label>
                <textarea
                  name="bio"
                  value={editFormData.bio}
                  onChange={handleEditInputChange}
                  rows="3"
                  placeholder="Tell us about yourself..."
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-1.5"
              >
                {submitting ? (
                  <>
                    <div className="animate-spin rounded-full h-3.5 w-3.5 border-b-2 border-white"></div>
                    <span>Saving...</span>
                  </>
                ) : (
                  <>
                    <FiSave className="w-3.5 h-3.5" />
                    <span>Save Changes</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Change Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-2xl w-full max-w-md">
            <div className="border-b border-gray-200 px-4 py-2.5 flex items-center justify-between">
              <h2 className="text-base font-bold text-gray-900">Change Password</h2>
              <button
                onClick={() => setShowPasswordModal(false)}
                className="p-1.5 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <FiX className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            <form onSubmit={handleChangePassword} className="p-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Current Password *
                </label>
                <div className="relative">
                  <input
                    type={showPasswords.old ? 'text' : 'password'}
                    name="oldPassword"
                    value={passwordData.oldPassword}
                    onChange={handlePasswordInputChange}
                    required
                    className="w-full px-3 py-1.5 pr-9 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => togglePasswordVisibility('old')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-900"
                  >
                    {showPasswords.old ? <FiEyeOff className="w-3.5 h-3.5" /> : <FiEye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  New Password *
                </label>
                <div className="relative">
                  <input
                    type={showPasswords.new ? 'text' : 'password'}
                    name="newPassword"
                    value={passwordData.newPassword}
                    onChange={handlePasswordInputChange}
                    required
                    minLength={6}
                    className="w-full px-3 py-1.5 pr-9 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => togglePasswordVisibility('new')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-900"
                  >
                    {showPasswords.new ? <FiEyeOff className="w-3.5 h-3.5" /> : <FiEye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Confirm New Password *
                </label>
                <div className="relative">
                  <input
                    type={showPasswords.confirm ? 'text' : 'password'}
                    name="confirmPassword"
                    value={passwordData.confirmPassword}
                    onChange={handlePasswordInputChange}
                    required
                    minLength={6}
                    className="w-full px-3 py-1.5 pr-9 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                  <button
                    type="button"
                    onClick={() => togglePasswordVisibility('confirm')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 text-gray-600 hover:text-gray-900"
                  >
                    {showPasswords.confirm ? <FiEyeOff className="w-3.5 h-3.5" /> : <FiEye className="w-3.5 h-3.5" />}
                  </button>
                </div>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-1.5"
              >
                {submitting ? (
                  <>
                    <div className="animate-spin rounded-full h-3.5 w-3.5 border-b-2 border-white"></div>
                    <span>Changing...</span>
                  </>
                ) : (
                  <>
                    <FiLock className="w-3.5 h-3.5" />
                    <span>Change Password</span>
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

export default Profile;
