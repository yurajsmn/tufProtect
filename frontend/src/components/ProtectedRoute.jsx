import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ProtectedRoute = ({ children }) => {
  const { user, loading } = useAuth();

  // 1. Show a clean loading state while checking the refresh token session
  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <p style={styles.loadingText}>Loading...</p>
      </div>
    );
  }

  // 2. Redirect to Login if the user is not authenticated
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // 3. Render the protected page if authenticated
  return children;
};

const styles = {
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    height: '100vh',
    backgroundColor: '#0a0b10',
    color: '#ffffff',
    fontFamily: "'Inter', sans-serif",
  },
  spinner: {
    width: '40px',
    height: '40px',
    border: '4px solid rgba(255, 255, 255, 0.1)',
    borderTop: '4px solid #6366f1', // Sleek Indigo color
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
  loadingText: {
    marginTop: '16px',
    fontSize: '1rem',
    color: '#94a3b8',
  }
};

// Add standard keyframe animation in index.css later
export default ProtectedRoute;
