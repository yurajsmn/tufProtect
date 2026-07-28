import { createContext, useState, useEffect, useContext } from 'react';
import api, { setAccessToken } from '../api/axios';

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null); // Stores authenticated user info
  const [loading, setLoading] = useState(true); // Manages loading state during initial refresh check

  // 1. Silent Refresh on Mount: Check if a refresh cookie already exists to restore session
  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Attempt to get new access token using HttpOnly cookie
        const res = await api.post('/api/auth/refresh');
        const token = res.data.accessToken;
        setAccessToken(token);

        // Fetch user data from dashboard to confirm authentication is active
        const userRes = await api.get('/api/dashboard');
        setUser(userRes.data.user);
      } catch (err) {
        console.log('No active session found.');
      } finally {
        setLoading(false);
      }
    };
    checkAuth();
  }, []);

  // 2. Login function: Submits email and password, saves access token, gets user info
  const login = async (email, password) => {
    const res = await api.post('/api/auth/login', { email, password });
    const token = res.data.accessToken;
    setAccessToken(token);

    const userRes = await api.get('/api/dashboard');
    setUser(userRes.data.user);
    return res.data;
  };

  // 3. Register function: Submits new registration request
  const register = async (email, password) => {
    const res = await api.post('/api/auth/register', { email, password });
    return res.data;
  };

  // 4. Logout function: Invalidate the refresh cookie in the backend
  const logout = async () => {
    try {
      await api.post('/api/auth/logout');
    } finally {
      // Ensure we clear client state regardless of server response
      setAccessToken('');
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, loading, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom Hook to consume the AuthContext easily in components
export const useAuth = () => useContext(AuthContext);
