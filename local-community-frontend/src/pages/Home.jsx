import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { FiCalendar, FiBriefcase, FiBell, FiUsers, FiArrowRight, FiTrendingUp } from 'react-icons/fi';
import { getAllEvents } from '../api/eventApi';
import { getAllServices } from '../api/serviceApi';
import { getAllAnnouncements } from '../api/announcementApi';
import { getAllUsers } from '../api/userApi';
import { getGreeting } from '../utils/helpers';
import EventCard from '../components/EventCard';
import ServiceCard from '../components/ServiceCard';
import AnnouncementCard from '../components/AnnouncementCard';

const Home = () => {
  const { user, isAdmin } = useAuth();
  const [loading, setLoading] = useState(true);
  const [stats, setStats] = useState({
    events: [],
    services: [],
    announcements: [],
    totalMembers: 0,
  });

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      const [eventsRes, servicesRes, announcementsRes, usersRes] = await Promise.all([
        getAllEvents(),
        getAllServices(),
        getAllAnnouncements(),
        getAllUsers(),
      ]);

      setStats({
        events: eventsRes.slice(0, 3),
        services: servicesRes.slice(0, 3),
        announcements: announcementsRes.slice(0, 3),
        totalMembers: usersRes.length,
      });
    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const quickStats = [
    {
      title: 'Events',
      count: stats.events.length,
      icon: FiCalendar,
      color: 'from-blue-500 to-purple-500',
      link: '/events',
    },
    {
      title: 'Services',
      count: stats.services.length,
      icon: FiBriefcase,
      color: 'from-green-500 to-teal-500',
      link: '/services',
    },
    {
      title: 'Announcements',
      count: stats.announcements.length,
      icon: FiBell,
      color: 'from-orange-500 to-red-500',
      link: '/announcements',
    },
    {
      title: 'Members',
      count: stats.totalMembers,
      icon: FiUsers,
      color: 'from-purple-500 to-pink-500',
      link: '/members',
    },
  ];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-gray-50 via-blue-50 to-purple-50">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-linear-to-br from-gray-50 via-blue-50 to-purple-50">
      {/* Hero Section */}
      <div className="relative bg-linear-to-br from-slate-800 via-slate-900 to-gray-900 text-white shadow-sm overflow-hidden">
        {/* Subtle Background Glow */}
        <div className="absolute inset-0">
          <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/10 rounded-full filter blur-3xl"></div>
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-600/10 rounded-full filter blur-3xl"></div>
        </div>
        
        {/* Minimal Dot Pattern */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)', backgroundSize: '40px 40px' }}></div>
        
        <div className="relative max-w-7xl mx-auto px-6 py-5">
          <div className="text-center space-y-1">
            <h1 className="text-xl sm:text-2xl font-extrabold tracking-tight">
              <span className="bg-linear-to-r from-cyan-300 via-blue-300 to-purple-300 bg-clip-text text-transparent">
                {getGreeting()}, {user?.username}!
              </span> 
              <span className="inline-block animate-wave">👋</span>
            </h1>
            <p className="text-xs text-gray-200">
              Welcome to your community dashboard
            </p>
            {isAdmin && (
              <div className="pt-1">
                <span className="inline-flex items-center px-2.5 py-0.5 bg-white/10 backdrop-blur-md rounded-lg text-xs font-semibold border border-white/20 shadow-sm hover:bg-white/15 hover:scale-105 transition-all duration-300">
                  <FiTrendingUp className="w-2.5 h-2.5 mr-1" />
                  Admin Dashboard
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="max-w-7xl mx-auto px-6 -mt-4 pb-3">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-2.5">
          {quickStats.map((stat, index) => (
            <Link
              key={index}
              to={stat.link}
              className="relative bg-white rounded-lg shadow-sm hover:shadow-md transition-all duration-300 p-2.5 group overflow-hidden"
            >
              {/* Background Gradient Effect */}
              <div className={`absolute inset-0 bg-linear-to-br ${stat.color} opacity-0 group-hover:opacity-5 transition-opacity duration-300`}></div>
              
              {/* Content */}
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-1.5">
                  <div className={`p-1.5 rounded-lg bg-linear-to-br ${stat.color} shadow-sm transform group-hover:scale-110 group-hover:rotate-3 transition-all duration-300`}>
                    <stat.icon className="w-3.5 h-3.5 text-white" />
                  </div>
                  <div className="p-0.5 bg-gray-100 rounded-full group-hover:bg-blue-50 transition-colors duration-300">
                    <FiArrowRight className="w-3 h-3 text-gray-400 group-hover:text-blue-600 group-hover:translate-x-1 transition-all duration-300" />
                  </div>
                </div>
                
                <div className="space-y-0.5">
                  <p className="text-xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors duration-300">
                    {stat.count}
                  </p>
                  <p className="text-[9px] font-semibold text-gray-600 uppercase tracking-wide">
                    {stat.title}
                  </p>
                </div>
                
                {/* Bottom Accent Line */}
                <div className={`mt-1.5 h-0.5 w-0 group-hover:w-full bg-linear-to-r ${stat.color} rounded-full transition-all duration-500`}></div>
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Announcements */}
      {stats.announcements.length > 0 && (
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-gray-900">
              Recent Announcements
            </h2>
            <Link
              to="/announcements"
              className="group px-3 py-1.5 bg-linear-to-r from-emerald-500 to-teal-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 font-semibold text-xs flex items-center gap-1.5 shadow-md hover:-translate-y-0.5"
            >
              <span>View All</span>
              <FiArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3">
            {stats.announcements.map((announcement) => (
              <AnnouncementCard
                key={announcement.announcement_id}
                announcement={announcement}
                isAdmin={false}
                readOnly={true}
              />
            ))}
          </div>
        </div>
      )}

      {/* Upcoming Events */}
      {stats.events.length > 0 && (
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-gray-900">Upcoming Events</h2>
            <Link
              to="/events"
              className="group px-3 py-1.5 bg-linear-to-r from-emerald-500 to-teal-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 font-semibold text-xs flex items-center gap-1.5 shadow-md hover:-translate-y-0.5"
            >
              <span>View All</span>
              <FiArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3">
            {stats.events.map((event) => (
              <EventCard
                key={event.event_id}
                event={event}
                isOrganizer={false}
                isAttending={event.attendeesId?.includes(user?.user_id)}
                currentUserId={user?.user_id}
                readOnly={true}
              />
            ))}
          </div>
        </div>
      )}

      {/* Recent Services */}
      {stats.services.length > 0 && (
        <div className="max-w-7xl mx-auto px-6 py-4 pb-8">
          <div className="flex items-center justify-between mb-3">
            <h2 className="text-lg font-bold text-gray-900">Recent Services</h2>
            <Link
              to="/services"
              className="group px-3 py-1.5 bg-linear-to-r from-emerald-500 to-teal-600 text-white rounded-lg hover:shadow-lg transition-all duration-300 font-semibold text-xs flex items-center gap-1.5 shadow-md hover:-translate-y-0.5"
            >
              <span>View All</span>
              <FiArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-3">
            {stats.services.map((service) => (
              <ServiceCard
                key={service.service_id}
                service={service}
                isRequester={false}
                isProvider={false}
                currentUserId={user?.user_id}
                readOnly={true}
              />
            ))}
          </div>
        </div>
      )}

      {/* Empty State */}
      {stats.events.length === 0 &&
        stats.services.length === 0 &&
        stats.announcements.length === 0 && (
          <div className="max-w-7xl mx-auto px-6 py-4 pb-8">
            <div className="bg-white rounded-lg shadow-sm p-8 text-center">
              <FiUsers className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <h3 className="text-xl font-bold text-gray-900 mb-1.5">
                Welcome to Your Community!
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                Start exploring events, services, and announcements in your area.
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link
                  to="/events"
                  className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Browse Events
                </Link>
                <Link
                  to="/services"
                  className="px-4 py-2 text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Find Services
                </Link>
              </div>
            </div>
          </div>
        )}
    </div>
  );
};

export default Home;
