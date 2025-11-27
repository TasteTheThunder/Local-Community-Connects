import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { FiCalendar, FiPlus, FiFilter, FiX, FiMapPin, FiClock, FiUsers, FiEdit2, FiTrash2, FiUserCheck, FiUserX } from 'react-icons/fi';
import { 
  getAllEvents, 
  createEvent, 
  updateEvent, 
  deleteEvent, 
  joinEvent, 
  leaveEvent 
} from '../api/eventApi';
import EventCard from '../components/EventCard';
import toast from 'react-hot-toast';

const Events = () => {
  const { user } = useAuth();
  const [events, setEvents] = useState([]);
  const [filteredEvents, setFilteredEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [filter, setFilter] = useState('all'); // all, joined, upcoming, past
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    event_date: '',
    location: '',
  });
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetchEvents();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [filter, events]);

  const fetchEvents = async () => {
    try {
      setLoading(true);
      const data = await getAllEvents();
      setEvents(data);
    } catch (error) {
      toast.error('Failed to load events');
      console.error('Error fetching events:', error);
    } finally {
      setLoading(false);
    }
  };

  const applyFilters = () => {
    let filtered = [...events];
    const now = new Date();

    switch (filter) {
      case 'joined':
        filtered = filtered.filter((event) =>
          event.attendeesId?.includes(user?.user_id)
        );
        break;
      case 'upcoming':
        filtered = filtered.filter(
          (event) => new Date(event.event_date) >= now
        );
        break;
      case 'past':
        filtered = filtered.filter(
          (event) => new Date(event.event_date) < now
        );
        break;
      default:
        break;
    }

    // Sort by date (upcoming first)
    filtered.sort((a, b) => new Date(a.event_date) - new Date(b.event_date));
    setFilteredEvents(filtered);
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleCreateEvent = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    try {
      const result = await createEvent({
        ...formData,
        organizer_id: user.user_id,
      });

      if (result.success) {
        toast.success(result.message || 'Event created successfully!');
        setShowCreateModal(false);
        setFormData({ title: '', description: '', event_date: '', location: '' });
        fetchEvents();
      }
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to create event');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEditEvent = async (event) => {
    // You can implement an edit modal similar to create modal
    // For now, we'll show a simple alert
    toast.info('Edit functionality - coming soon!');
  };

  const handleDeleteEvent = async (eventId) => {
    if (!window.confirm('Are you sure you want to delete this event?')) {
      return;
    }

    try {
      await deleteEvent(eventId);
      toast.success('Event deleted successfully!');
      fetchEvents();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to delete event');
    }
  };

  const handleJoinEvent = async (eventId) => {
    try {
      const result = await joinEvent(eventId);
      toast.success(result.message || 'Joined event successfully!');
      fetchEvents();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to join event');
    }
  };

  const handleLeaveEvent = async (eventId) => {
    try {
      const result = await leaveEvent(eventId);
      toast.success(result.message || 'Left event successfully!');
      fetchEvents();
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to leave event');
    }
  };

  const handleViewDetails = (event) => {
    setSelectedEvent(event);
    setShowDetailModal(true);
  };

  const filterButtons = [
    { value: 'all', label: 'All Events' },
    { value: 'joined', label: 'My Events' },
    { value: 'upcoming', label: 'Upcoming' },
    { value: 'past', label: 'Past' },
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
      {/* Unified Control Bar */}
      <div className="pt-4 pb-3">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white/80 backdrop-blur-xl rounded-xl p-3 border border-gray-200/50 shadow-lg">
            {/* Top Row: Title and Action */}
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-gray-200/50">
              <div className="flex items-center gap-2.5">
                <div className="p-2 bg-linear-to-br from-emerald-500 via-teal-500 to-cyan-600 rounded-lg shadow-md">
                  <FiCalendar className="w-4 h-4 text-white" />
                </div>
                <div>
                  <h1 className="text-base font-bold text-gray-900">Community Events</h1>
                  <p className="text-xs text-gray-500">Discover and join events in your community</p>
                </div>
              </div>
              <button
                onClick={() => setShowCreateModal(true)}
                className="px-3.5 py-1.5 bg-linear-to-r from-emerald-500 to-teal-600 text-white rounded-lg hover:from-emerald-600 hover:to-teal-700 transition-all duration-300 font-semibold text-sm flex items-center gap-2 shadow-md hover:shadow-lg hover:-translate-y-0.5"
              >
                <FiPlus className="w-4 h-4" />
                <span>Create Event</span>
              </button>
            </div>
            
            {/* Bottom Row: Filters */}
            <div className="flex items-center gap-2 flex-wrap">
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-orange-50 rounded-lg border border-orange-200">
                <FiFilter className="w-3 h-3 text-orange-600" />
                <span className="text-xs font-semibold text-orange-700">Filters</span>
              </div>
              
              {/* Filter Dropdown */}
              <div className="flex items-center gap-1.5 px-2.5 py-1 bg-linear-to-r from-red-50 to-orange-50 rounded-lg border border-red-200/50">
                <label className="text-xs font-semibold text-gray-700">View</label>
                <select
                  value={filter}
                  onChange={(e) => setFilter(e.target.value)}
                  className="px-2 py-0.5 text-xs font-medium border-0 bg-white rounded-md focus:ring-2 focus:ring-orange-400 shadow-sm hover:shadow transition-all cursor-pointer text-gray-800"
                >
                  {filterButtons.map((btn) => (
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

      {/* Events Grid */}
      <div className="pb-2">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredEvents.map((event) => (
                <EventCard
                  key={event.event_id}
                  event={event}
                  isOrganizer={event.organizer_id === user?.user_id}
                  isAttending={event.attendeesId?.includes(user?.user_id)}
                  currentUserId={user?.user_id}
                  onEdit={handleEditEvent}
                  onDelete={handleDeleteEvent}
                  onJoin={handleJoinEvent}
                  onLeave={handleLeaveEvent}
                  onClick={handleViewDetails}
                />
              ))}
            </div>
          ) : (
            <div className="bg-white rounded-lg shadow-sm p-10 text-center">
              <FiCalendar className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <h3 className="text-lg font-bold text-gray-900 mb-1">
                No events found
              </h3>
              <p className="text-sm text-gray-600 mb-4">
                {filter === 'joined'
                  ? "You haven't joined any events yet."
                  : 'No events match your filter.'}
              </p>
              <button
                onClick={() => setShowCreateModal(true)}
                className="px-4 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Create an Event
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Create Event Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-white border-b border-gray-200 px-4 py-2.5 flex items-center justify-between">
              <h2 className="text-base font-bold text-gray-900">
                Create New Event
              </h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="p-1 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <FiX className="w-4 h-4 text-gray-600" />
              </button>
            </div>

            <form onSubmit={handleCreateEvent} className="p-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  Event Title *
                </label>
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter event title"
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
                  placeholder="Describe your event..."
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  <FiClock className="inline w-3.5 h-3.5 mr-1" />
                  Date & Time *
                </label>
                <input
                  type="datetime-local"
                  name="event_date"
                  value={formData.event_date}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-700 mb-1">
                  <FiMapPin className="inline w-3.5 h-3.5 mr-1" />
                  Location *
                </label>
                <input
                  type="text"
                  name="location"
                  value={formData.location}
                  onChange={handleInputChange}
                  required
                  className="w-full px-3 py-1.5 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Enter event location"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors text-xs font-semibold disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2"
              >
                {submitting ? (
                  <>
                    <div className="animate-spin rounded-full h-3.5 w-3.5 border-b-2 border-white"></div>
                    <span>Creating...</span>
                  </>
                ) : (
                  <>
                    <FiPlus className="w-3.5 h-3.5" />
                    <span>Create Event</span>
                  </>
                )}
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Event Detail Modal */}
      {showDetailModal && selectedEvent && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4" style={{ zIndex: 9999 }}>
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            {/* Header with Gradient */}
            <div className="relative h-24 bg-linear-to-r from-purple-500 to-indigo-600 flex items-center justify-center">
              <div className="absolute inset-0 bg-black/10"></div>
              <div className="relative z-10">
                <div className="mx-auto mb-1.5">
                  <div className="text-5xl">📅</div>
                </div>
                <div className="text-center">
                  <span className={`inline-block px-2.5 py-0.5 rounded-full text-[10px] font-semibold ${
                    new Date(selectedEvent.event_date) < new Date()
                      ? 'bg-gray-200 text-gray-700'
                      : 'bg-white/20 backdrop-blur-sm text-white'
                  }`}>
                    {new Date(selectedEvent.event_date) < new Date() ? 'PAST EVENT' : 'UPCOMING EVENT'}
                  </span>
                </div>
              </div>
              <button
                onClick={() => {
                  setShowDetailModal(false);
                  setSelectedEvent(null);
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
                  {selectedEvent.title}
                </h3>
              </div>

              {/* Metadata */}
              <div className="flex flex-wrap items-center gap-2 text-[11px] text-gray-600 pb-2 border-b">
                <div className="flex items-center space-x-1">
                  <FiCalendar className="w-3 h-3 text-blue-600" />
                  <span className="font-medium">
                    {new Date(selectedEvent.event_date).toLocaleDateString('en-US', {
                      weekday: 'long',
                      year: 'numeric',
                      month: 'long',
                      day: 'numeric'
                    })}
                  </span>
                </div>
                <span>•</span>
                <div className="flex items-center space-x-1">
                  <FiClock className="w-3 h-3 text-indigo-600" />
                  <span>
                    {new Date(selectedEvent.event_date).toLocaleTimeString('en-US', {
                      hour: '2-digit',
                      minute: '2-digit'
                    })}
                  </span>
                </div>
                {selectedEvent.location && (
                  <>
                    <span>•</span>
                    <div className="flex items-center space-x-1">
                      <FiMapPin className="w-3 h-3 text-red-500" />
                      <span>{selectedEvent.location}</span>
                    </div>
                  </>
                )}
                <span>•</span>
                <div className="flex items-center space-x-1">
                  <FiUsers className="w-3 h-3 text-purple-600" />
                  <span className="font-medium text-purple-600">
                    {selectedEvent.attendeesCount || 0} {selectedEvent.attendeesCount === 1 ? 'Attendee' : 'Attendees'}
                  </span>
                </div>
              </div>

              {/* Description */}
              <div>
                <h4 className="text-sm font-semibold text-gray-900 mb-1">About this Event</h4>
                <p className="text-xs text-gray-700 leading-relaxed whitespace-pre-wrap">
                  {selectedEvent.description || 'No description provided'}
                </p>
              </div>

              {/* Organizer Badge */}
              {selectedEvent.organizer_id === user?.user_id && (
                <div className="bg-purple-50 border border-purple-200 rounded-lg p-2">
                  <div className="flex items-center space-x-1.5 text-purple-700">
                    <FiUserCheck className="w-3.5 h-3.5" />
                    <span className="text-xs font-semibold">You're the organizer of this event</span>
                  </div>
                </div>
              )}

              {/* Attending Badge */}
              {selectedEvent.attendeesId?.includes(user?.user_id) && selectedEvent.organizer_id !== user?.user_id && (
                <div className="bg-indigo-50 border border-indigo-200 rounded-lg p-2">
                  <div className="flex items-center space-x-1.5 text-indigo-700">
                    <FiUserCheck className="w-3.5 h-3.5" />
                    <span className="text-xs font-semibold">You're attending this event</span>
                  </div>
                </div>
              )}

              {/* Actions */}
              {new Date(selectedEvent.event_date) >= new Date() && (
                <div className="flex flex-wrap items-center gap-2 pt-3 border-t">
                  {/* Organizer Actions */}
                  {selectedEvent.organizer_id === user?.user_id ? (
                    <>
                      <button
                        onClick={() => {
                          setShowDetailModal(false);
                          handleEditEvent(selectedEvent);
                        }}
                        className="flex-1 px-3 py-1.5 text-xs bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center space-x-1.5"
                      >
                        <FiEdit2 className="w-3.5 h-3.5" />
                        <span>Edit Event</span>
                      </button>
                      <button
                        onClick={() => {
                          setShowDetailModal(false);
                          handleDeleteEvent(selectedEvent.event_id);
                        }}
                        className="flex-1 px-3 py-1.5 text-xs bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-semibold flex items-center justify-center space-x-1.5"
                      >
                        <FiTrash2 className="w-3.5 h-3.5" />
                        <span>Delete Event</span>
                      </button>
                    </>
                  ) : (
                    /* Attendee Actions */
                    selectedEvent.attendeesId?.includes(user?.user_id) ? (
                      <button
                        onClick={() => {
                          setShowDetailModal(false);
                          handleLeaveEvent(selectedEvent.event_id);
                        }}
                        className="w-full px-3 py-1.5 text-xs bg-red-50 text-red-600 rounded-lg hover:bg-red-100 transition-colors font-semibold border border-red-200 flex items-center justify-center space-x-1.5"
                      >
                        <FiUserX className="w-3.5 h-3.5" />
                        <span>Leave Event</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => {
                          setShowDetailModal(false);
                          handleJoinEvent(selectedEvent.event_id);
                        }}
                        className="w-full px-3 py-1.5 text-xs bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors font-semibold flex items-center justify-center space-x-1.5"
                      >
                        <FiUserCheck className="w-3.5 h-3.5" />
                        <span>Join Event</span>
                      </button>
                    )
                  )}
                </div>
              )}

              {/* Past Event Notice */}
              {new Date(selectedEvent.event_date) < new Date() && (
                <div className="flex items-center justify-center space-x-1.5 text-gray-600 text-xs font-semibold bg-gray-50 px-3 py-2 rounded-lg border border-gray-200">
                  <FiCalendar className="w-4 h-4" />
                  <span>This event has ended</span>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Events;
