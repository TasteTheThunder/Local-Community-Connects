# 🚀 Local Community - Complete Routing Guide

## 📁 Project Structure

```
src/
├── api/                    # API service layer
│   ├── axiosConfig.js      # Axios configuration with interceptors
│   ├── userApi.js          # User & Authentication APIs
│   ├── announcementApi.js  # Announcements APIs
│   ├── eventApi.js         # Events APIs
│   ├── serviceApi.js       # Services APIs
│   ├── communityApi.js     # Community APIs
│   └── index.js            # Central API exports
├── context/
│   └── AuthContext.jsx     # Authentication context & hooks
├── router/
│   └── AppRouter.jsx       # Main routing configuration
├── pages/                  # Page components
├── components/             # Reusable components
└── App.jsx                 # Root component
```

## 🔐 Authentication System

### AuthContext Features

The `AuthContext` provides complete authentication management:

```jsx
import { useAuth } from './context/AuthContext';

function MyComponent() {
  const {
    user,              // Current user object
    token,             // JWT access token
    loading,           // Loading state
    isAuthenticated,   // Boolean - user logged in
    isAdmin,           // Boolean - user is admin
    login,             // Login function
    register,          // Register function
    logout,            // Logout function
    updateUserData,    // Update user in context
  } = useAuth();
  
  // Use authentication features...
}
```

### Usage Examples

#### Login
```jsx
import { useAuth } from '../context/AuthContext';
import toast from 'react-hot-toast';

function LoginPage() {
  const { login } = useAuth();
  
  const handleLogin = async (email, password) => {
    const result = await login({ email, password });
    
    if (result.success) {
      toast.success('Welcome back!');
      // User is automatically redirected to home
    } else {
      toast.error(result.error);
    }
  };
}
```

#### Register
```jsx
const handleRegister = async (userData) => {
  const result = await register(userData);
  
  if (result.success) {
    toast.success('Account created successfully!');
    // User is automatically logged in and redirected
  } else {
    toast.error(result.error);
  }
};
```

#### Logout
```jsx
const handleLogout = async () => {
  await logout();
  toast.success('Logged out successfully');
  // User is automatically redirected to /login
};
```

#### Check Authentication Status
```jsx
function ProtectedFeature() {
  const { isAuthenticated, isAdmin, user } = useAuth();
  
  if (!isAuthenticated) {
    return <p>Please log in</p>;
  }
  
  if (isAdmin) {
    return <AdminPanel />;
  }
  
  return <UserDashboard user={user} />;
}
```

## 🛣️ Routing System

### Route Types

#### 1. **Public Routes** (Login, Register)
- Accessible only when NOT authenticated
- Automatically redirect to home if user is logged in
- No navbar/footer

#### 2. **Protected Routes** (All other pages)
- Require authentication
- Automatically redirect to `/login` if not authenticated
- Include navbar and footer
- Loading state while checking authentication

#### 3. **404 Route**
- Catches all undefined routes
- Displays a friendly 404 page

### Available Routes

| Route | Access | Description |
|-------|--------|-------------|
| `/login` | Public | User login page |
| `/register` | Public | User registration page |
| `/` | Protected | Home dashboard |
| `/profile` | Protected | User profile page |
| `/events` | Protected | Browse and manage events |
| `/services` | Protected | Request/offer services |
| `/announcements` | Protected | View community announcements |
| `/communities` | Protected | Browse communities |
| `*` | Public | 404 Not Found page |

### Adding New Routes

#### Add a Protected Route:
```jsx
<Route
  path="/your-new-page"
  element={
    <ProtectedRoute>
      <AuthenticatedLayout>
        <YourNewPage />
      </AuthenticatedLayout>
    </ProtectedRoute>
  }
/>
```

#### Add a Public Route:
```jsx
<Route
  path="/your-public-page"
  element={
    <PublicLayout>
      <YourPublicPage />
    </PublicLayout>
  }
/>
```

#### Add an Admin-Only Route:
```jsx
const AdminRoute = ({ children }) => {
  const { isAdmin, loading } = useAuth();
  
  if (loading) return <LoadingSpinner />;
  if (!isAdmin) return <Navigate to="/" replace />;
  
  return children;
};

// Then use it:
<Route
  path="/admin-panel"
  element={
    <AdminRoute>
      <AuthenticatedLayout>
        <AdminPanel />
      </AuthenticatedLayout>
    </AdminRoute>
  }
/>
```

## 🎨 Layout System

### AuthenticatedLayout
Used for all protected pages. Includes:
- **Navbar** - Navigation with user menu
- **Main Content** - Your page component
- **Footer** - Site footer

### PublicLayout
Used for login/register pages. Includes:
- **Main Content** - Your page component (full screen)

## 🔔 Toast Notifications

React Hot Toast is integrated for user feedback:

```jsx
import toast from 'react-hot-toast';

// Success
toast.success('Operation successful!');

// Error
toast.error('Something went wrong');

// Loading
const loadingToast = toast.loading('Processing...');
// Later...
toast.dismiss(loadingToast);
toast.success('Done!');

// Custom
toast.custom(<CustomComponent />);
```

## 🚦 Navigation Patterns

### Programmatic Navigation
```jsx
import { useNavigate } from 'react-router-dom';

function MyComponent() {
  const navigate = useNavigate();
  
  const handleClick = () => {
    navigate('/events');
    // or
    navigate(-1); // Go back
  };
}
```

### Link Navigation
```jsx
import { Link } from 'react-router-dom';

<Link to="/events" className="...">
  View Events
</Link>
```

### NavLink (with active state)
```jsx
import { NavLink } from 'react-router-dom';

<NavLink
  to="/events"
  className={({ isActive }) =>
    isActive ? 'text-blue-600' : 'text-gray-600'
  }
>
  Events
</NavLink>
```

## 🛡️ Security Features

### 1. **JWT Token Management**
- Stored in localStorage
- Automatically attached to all API requests
- Removed on logout or 401 errors

### 2. **Protected Routes**
- Require authentication
- Automatic redirect to login
- Loading states prevent flash of content

### 3. **Auto Logout on 401**
- Axios interceptor detects expired tokens
- Automatically clears auth state
- Redirects to login page

### 4. **Role-Based Access**
- `isAdmin` flag in AuthContext
- Easy to implement admin-only features
- Can extend with more granular permissions

## 📱 Usage in Components

### Get Current User
```jsx
const { user } = useAuth();

return (
  <div>
    <h1>Welcome, {user.username}!</h1>
    <p>Email: {user.email}</p>
    <p>Role: {user.role}</p>
  </div>
);
```

### Conditional Rendering Based on Auth
```jsx
const { isAuthenticated, isAdmin } = useAuth();

return (
  <div>
    {isAuthenticated && <UserMenu />}
    {isAdmin && <AdminControls />}
    {!isAuthenticated && <LoginPrompt />}
  </div>
);
```

### Update User Data After Profile Edit
```jsx
const { updateUserData } = useAuth();

const handleProfileUpdate = async (newData) => {
  const response = await updateUser(userId, newData);
  updateUserData(response.user); // Update context
  toast.success('Profile updated!');
};
```

## 🔄 Data Flow

```
User Action → API Call → Response
     ↓
AuthContext Updates
     ↓
Components Re-render
     ↓
UI Updates
```

## 🎯 Best Practices

1. **Always use `useAuth()` hook** - Don't access context directly
2. **Handle loading states** - Show spinners while auth is loading
3. **Show toast notifications** - Give user feedback on actions
4. **Use try-catch blocks** - Handle API errors gracefully
5. **Clear sensitive data on logout** - Remove tokens and user data
6. **Validate on both client and server** - Never trust client-side validation alone
7. **Use environment variables** - Keep API URLs configurable

## 🚀 Getting Started

1. **Start the backend:**
```bash
cd local-community-backend
python app.py
```

2. **Start the frontend:**
```bash
cd local-community-frontend
npm run dev
```

3. **Open browser:**
```
http://localhost:5173
```

4. **First user is admin:**
The first user to register will automatically be assigned the admin role.

## 📝 Environment Variables

Create a `.env` file in the frontend root:

```env
VITE_API_URL=http://localhost:5000/api
VITE_APP_NAME=Local Community Connect
VITE_APP_VERSION=1.0.0
```

## 🐛 Troubleshooting

### "Cannot read properties of undefined"
- Check if `useAuth()` is used inside `AuthProvider`
- Verify component is inside `<BrowserRouter>`

### "Network Error"
- Backend server not running
- Check API URL in `.env` file
- CORS issues - verify backend CORS settings

### "401 Unauthorized"
- Token expired - logout and login again
- Token not in localStorage - check browser dev tools
- Invalid token - clear localStorage and login

### Loading spinner never disappears
- Check `loading` state in AuthContext
- Verify localStorage access is working
- Check browser console for errors

---

**Need Help?** Check the backend API documentation or create an issue on GitHub.
