/**
 * 📚 Quick Reference: How to Use Routing & Auth in Components
 * 
 * This file contains common patterns and examples for using
 * the authentication system and routing in your components.
 */

// ============================================================
// 1️⃣ BASIC AUTH USAGE
// ============================================================

import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import toast from 'react-hot-toast';

function ExampleComponent() {
  const { user, isAuthenticated, isAdmin, login, logout } = useAuth();
  const navigate = useNavigate();

  // Display user info
  if (isAuthenticated) {
    console.log('Current User:', user.username);
    console.log('User Email:', user.email);
    console.log('User Role:', user.role);
    console.log('Is Admin?', isAdmin);
  }

  return null;
}

// ============================================================
// 2️⃣ LOGIN FORM EXAMPLE
// ============================================================

function LoginFormExample() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const result = await login({
      email: formData.email,
      password: formData.password
    });

    if (result.success) {
      toast.success(`Welcome back, ${result.data.user.username}!`);
      navigate('/'); // Auto-redirects, but you can control it
    } else {
      toast.error(result.error || 'Login failed');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="email"
        value={formData.email}
        onChange={(e) => setFormData({...formData, email: e.target.value})}
        placeholder="Email"
        required
      />
      <input
        type="password"
        value={formData.password}
        onChange={(e) => setFormData({...formData, password: e.target.value})}
        placeholder="Password"
        required
      />
      <button type="submit">Login</button>
    </form>
  );
}

// ============================================================
// 3️⃣ REGISTER FORM EXAMPLE
// ============================================================

function RegisterFormExample() {
  const { register } = useAuth();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    bio: '',
    phone_number: '',
    avatar_color: '#3B82F6'
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    const result = await register(formData);

    if (result.success) {
      toast.success('Account created successfully!');
      // Auto redirects to home
    } else {
      toast.error(result.error || 'Registration failed');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {/* Form fields... */}
      <button type="submit">Create Account</button>
    </form>
  );
}

// ============================================================
// 4️⃣ LOGOUT BUTTON EXAMPLE
// ============================================================

function LogoutButtonExample() {
  const { logout, user } = useAuth();

  const handleLogout = async () => {
    if (window.confirm('Are you sure you want to logout?')) {
      await logout();
      toast.success('Logged out successfully!');
    }
  };

  return (
    <div>
      <span>Hello, {user.username}</span>
      <button onClick={handleLogout}>Logout</button>
    </div>
  );
}

// ============================================================
// 5️⃣ CONDITIONAL RENDERING BASED ON AUTH
// ============================================================

function ConditionalRenderExample() {
  const { isAuthenticated, isAdmin, user } = useAuth();

  return (
    <div>
      {/* Show only when logged in */}
      {isAuthenticated && (
        <div>Welcome, {user.username}!</div>
      )}

      {/* Show only when NOT logged in */}
      {!isAuthenticated && (
        <div>Please log in to continue</div>
      )}

      {/* Show only for admins */}
      {isAdmin && (
        <button>Admin Dashboard</button>
      )}

      {/* Show for regular users only */}
      {isAuthenticated && !isAdmin && (
        <p>You are a regular user</p>
      )}
    </div>
  );
}

// ============================================================
// 6️⃣ USING API WITH AUTH
// ============================================================

import { getAllEvents, createEvent } from '../api/eventApi';

function EventsExample() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);

  // Fetch data on mount
  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await getAllEvents();
        setEvents(data);
      } catch (error) {
        toast.error('Failed to load events');
        console.error(error);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  // Create new event
  const handleCreateEvent = async (eventData) => {
    try {
      const newEvent = await createEvent(eventData);
      setEvents([...events, newEvent]);
      toast.success('Event created!');
    } catch (error) {
      toast.error(error.response?.data?.error || 'Failed to create event');
    }
  };

  if (loading) return <div>Loading...</div>;

  return (
    <div>
      {events.map(event => (
        <div key={event.event_id}>{event.title}</div>
      ))}
    </div>
  );
}

// ============================================================
// 7️⃣ NAVIGATION EXAMPLES
// ============================================================

import { Link, NavLink, useNavigate } from 'react-router-dom';

function NavigationExamples() {
  const navigate = useNavigate();

  // Basic Link
  const linkExample = <Link to="/events">View Events</Link>;

  // NavLink with active state
  const navLinkExample = (
    <NavLink
      to="/events"
      className={({ isActive }) =>
        `px-4 py-2 ${isActive ? 'text-blue-600 font-bold' : 'text-gray-600'}`
      }
    >
      Events
    </NavLink>
  );

  // Programmatic navigation
  const handleButtonClick = () => {
    navigate('/events');
  };

  // Go back
  const goBack = () => {
    navigate(-1);
  };

  // Navigate with state
  const navigateWithState = () => {
    navigate('/events', { state: { fromDashboard: true } });
  };

  return null;
}

// ============================================================
// 8️⃣ UPDATE USER PROFILE EXAMPLE
// ============================================================

import { updateUser } from '../api/userApi';

function ProfileUpdateExample() {
  const { user, updateUserData } = useAuth();
  const [formData, setFormData] = useState({
    username: user.username,
    bio: user.bio || '',
    phone_number: user.phone_number || ''
  });

  const handleUpdate = async (e) => {
    e.preventDefault();

    try {
      const response = await updateUser(user.user_id, formData);
      
      // Update the auth context with new user data
      updateUserData(response.user);
      
      toast.success('Profile updated successfully!');
    } catch (error) {
      toast.error('Failed to update profile');
    }
  };

  return (
    <form onSubmit={handleUpdate}>
      <input
        value={formData.username}
        onChange={(e) => setFormData({...formData, username: e.target.value})}
      />
      <button type="submit">Update Profile</button>
    </form>
  );
}

// ============================================================
// 9️⃣ ADMIN-ONLY FEATURE EXAMPLE
// ============================================================

import { createAnnouncement } from '../api/announcementApi';

function AdminAnnouncementForm() {
  const { isAdmin } = useAuth();

  // Don't render if not admin
  if (!isAdmin) {
    return <div>Access denied. Admin only.</div>;
  }

  const handleCreateAnnouncement = async (data) => {
    try {
      await createAnnouncement(data);
      toast.success('Announcement created!');
    } catch (error) {
      toast.error('Failed to create announcement');
    }
  };

  return (
    <div>
      <h2>Create Announcement (Admin Only)</h2>
      {/* Form here */}
    </div>
  );
}

// ============================================================
// 🔟 LOADING STATES EXAMPLE
// ============================================================

function LoadingStateExample() {
  const { loading: authLoading } = useAuth();
  const [dataLoading, setDataLoading] = useState(true);

  if (authLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
      </div>
    );
  }

  if (dataLoading) {
    return <div>Loading data...</div>;
  }

  return <div>Content loaded!</div>;
}

// ============================================================
// 1️⃣1️⃣ ERROR HANDLING PATTERNS
// ============================================================

function ErrorHandlingExample() {
  const handleApiCall = async () => {
    try {
      const response = await someApiFunction();
      toast.success('Success!');
      return response;
    } catch (error) {
      // Handle specific error codes
      if (error.response?.status === 401) {
        toast.error('Please log in again');
      } else if (error.response?.status === 403) {
        toast.error('You do not have permission');
      } else if (error.response?.status === 404) {
        toast.error('Resource not found');
      } else {
        // Generic error message
        toast.error(error.response?.data?.error || 'Something went wrong');
      }
      console.error('API Error:', error);
    }
  };

  return null;
}

// ============================================================
// 1️⃣2️⃣ CUSTOM HOOKS EXAMPLE
// ============================================================

// Create a custom hook for fetching events
function useEvents() {
  const [events, setEvents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchEvents = async () => {
      try {
        const data = await getAllEvents();
        setEvents(data);
        setError(null);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchEvents();
  }, []);

  return { events, loading, error };
}

// Use the custom hook
function EventsList() {
  const { events, loading, error } = useEvents();

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <div>
      {events.map(event => (
        <div key={event.event_id}>{event.title}</div>
      ))}
    </div>
  );
}

export default {
  ExampleComponent,
  LoginFormExample,
  RegisterFormExample,
  LogoutButtonExample,
  ConditionalRenderExample,
  EventsExample,
  NavigationExamples,
  ProfileUpdateExample,
  AdminAnnouncementForm,
  LoadingStateExample,
  ErrorHandlingExample,
  useEvents,
  EventsList
};
