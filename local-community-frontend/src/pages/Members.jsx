import { useEffect, useState } from 'react';
import { FiUsers, FiSearch, FiFilter } from 'react-icons/fi';
import { getAllUsers } from '../api/userApi';
import MemberCard from '../components/MemberCard';
import toast from 'react-hot-toast';

const Members = () => {
  const [members, setMembers] = useState([]);
  const [filteredMembers, setFilteredMembers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRole, setFilterRole] = useState('all'); // all, admin, member

  useEffect(() => {
    fetchMembers();
  }, []);

  useEffect(() => {
    filterMembers();
  }, [searchQuery, filterRole, members]);

  const fetchMembers = async () => {
    try {
      setLoading(true);
      const data = await getAllUsers();
      setMembers(data);
      setFilteredMembers(data);
    } catch (error) {
      toast.error('Failed to load members');
      console.error('Error fetching members:', error);
    } finally {
      setLoading(false);
    }
  };

  const filterMembers = () => {
    let filtered = [...members];

    // Filter by search query
    if (searchQuery.trim()) {
      filtered = filtered.filter(
        (member) =>
          member.username?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          member.email?.toLowerCase().includes(searchQuery.toLowerCase()) ||
          member.bio?.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    // Filter by role
    if (filterRole === 'admin') {
      filtered = filtered.filter((member) => member.role === 'admin');
    } else if (filterRole === 'member') {
      // Show all non-admin users (role could be 'user', 'member', or anything other than 'admin')
      filtered = filtered.filter((member) => member.role !== 'admin');
    }

    setFilteredMembers(filtered);
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-50 via-blue-50 to-purple-50">
        <div className="relative">
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-slate-200"></div>
          <div className="animate-spin rounded-full h-16 w-16 border-4 border-t-purple-600 border-r-transparent border-b-transparent border-l-transparent absolute top-0"></div>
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
          <div className="absolute top-0 right-0 w-96 h-96 bg-purple-600/10 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-600/10 rounded-full filter blur-3xl"></div>
        </div>

        {/* Minimal Dot Pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        ></div>

        <div className="relative max-w-7xl mx-auto px-6 py-5">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-2 mb-1">
                <div className="p-2 bg-white/10 backdrop-blur-md rounded-xl">
                  <FiUsers className="w-5 h-5 text-white" />
                </div>
                <h1 className="text-xl font-bold">Community Members</h1>
              </div>
              <p className="text-xs text-gray-300">
                Connect with amazing people in your community
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        {/* Search and Filter Bar */}
        <div className="bg-white rounded-lg shadow-sm p-3 mb-4">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-3">
            {/* Search - Smaller */}
            <div className="relative w-full md:w-64">
              <div className="absolute inset-y-0 left-0 pl-2.5 flex items-center pointer-events-none">
                <FiSearch className="h-3.5 w-3.5 text-gray-400" />
              </div>
              <input
                type="text"
                placeholder="Search by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="block w-full pl-8 pr-2.5 py-1.5 text-xs border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all"
              />
            </div>

            {/* Filter with styled dropdown */}
            <div className="flex items-center gap-2">
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-orange-50 rounded-lg border border-orange-200">
                <FiFilter className="w-3 h-3 text-orange-600" />
                <span className="text-xs font-semibold text-orange-700">Filters</span>
              </div>

              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-linear-to-r from-red-50 to-orange-50 rounded-lg border border-red-200/50">
                <select
                  value={filterRole}
                  onChange={(e) => setFilterRole(e.target.value)}
                  className="px-2.5 py-1 text-xs font-medium border-0 bg-transparent text-gray-700 rounded-lg focus:ring-2 focus:ring-orange-500 transition-all cursor-pointer"
                >
                  <option value="all">All Members</option>
                  <option value="admin">Admins Only</option>
                  <option value="member">Members Only</option>
                </select>
              </div>
            </div>
          </div>

          {/* Results Count */}
          <div className="mt-2 pt-2 border-t border-gray-100">
            <p className="text-xs text-gray-500">
              Showing <span className="font-semibold text-purple-600">{filteredMembers.length}</span> of{' '}
              <span className="font-semibold">{members.length}</span> members
            </p>
          </div>
        </div>

        {/* Members Grid */}
        {filteredMembers.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filteredMembers.map((member) => (
              <MemberCard key={member.user_id} member={member} />
            ))}
          </div>
        ) : (
          <div className="bg-white rounded-lg shadow-sm p-12 text-center">
            <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <FiUsers className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 mb-2">No members found</h3>
            <p className="text-sm text-gray-500">
              {searchQuery || filterRole !== 'all'
                ? 'Try adjusting your search or filter criteria'
                : 'No members in the community yet'}
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default Members;
