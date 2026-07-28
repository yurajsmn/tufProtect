import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';
import api from '../api/axios';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [dashboardData, setDashboardData] = useState(null);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch data from the protected API endpoint
  useEffect(() => {
    const fetchDashboard = async () => {
      try {
        const res = await api.get('/api/dashboard');
        setDashboardData(res.data);
      } catch (err) {
        console.error(err);
        setError('Failed to load protected dashboard data.');
      } finally {
        setLoading(false);
      }
    };

    fetchDashboard();
  }, []);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (err) {
      console.error('Logout error:', err);
    }
  };

  return (
    <div style={styles.container}>
      <nav style={styles.navbar}>
        <div style={styles.navBrand}>tufProtect</div>
        <button onClick={handleLogout} style={styles.logoutBtn}>
          Log Out
        </button>
      </nav>

      <main style={styles.main}>
        <div style={styles.welcomeCard}>
          <h1 style={styles.greeting}>Welcome, {user?.email || 'User'}!</h1>
          <p style={styles.info}>You have successfully logged into the protected area of tufProtect.</p>
          <div style={styles.meta}>
            <p style={styles.metaText}><strong>Email Address:</strong> {user?.email}</p>
            <p style={styles.metaText}><strong>User ID:</strong> <code style={styles.code}>{user?.id}</code></p>
          </div>
        </div>

        <div style={styles.card}>
          <h2 style={styles.cardTitle}>Protected Data from Server</h2>
          {loading ? (
            <p style={styles.status}>Fetching protected data...</p>
          ) : error ? (
            <p style={styles.error}>{error}</p>
          ) : (
            <div style={styles.responseBox}>
              <pre style={styles.pre}>{JSON.stringify(dashboardData, null, 2)}</pre>
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

const styles = {
  container: {
    minHeight: '100vh',
    backgroundColor: '#0a0b10',
    color: '#ffffff',
    fontFamily: "'Inter', sans-serif",
  },
  navbar: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 32px',
    backgroundColor: '#11121a',
    borderBottom: '1px solid #222533',
  },
  navBrand: {
    fontSize: '1.3rem',
    fontWeight: '700',
    color: '#6366f1', // Solid Indigo
  },
  logoutBtn: {
    padding: '8px 16px',
    borderRadius: '6px',
    border: '1px solid #334155',
    backgroundColor: 'transparent',
    color: '#cbd5e1',
    fontSize: '0.9rem',
    fontWeight: '500',
    cursor: 'pointer',
    transition: 'background-color 0.2s',
  },
  main: {
    maxWidth: '700px',
    margin: '40px auto',
    padding: '0 20px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  welcomeCard: {
    backgroundColor: '#11121a',
    border: '1px solid #222533',
    borderRadius: '12px',
    padding: '24px',
  },
  greeting: {
    fontSize: '1.8rem',
    fontWeight: '700',
    margin: '0 0 8px 0',
    color: '#ffffff',
  },
  info: {
    fontSize: '0.95rem',
    color: '#94a3b8',
    margin: '0 0 16px 0',
  },
  meta: {
    borderTop: '1px solid #222533',
    paddingTop: '16px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  metaText: {
    margin: 0,
    fontSize: '0.9rem',
    color: '#cbd5e1',
  },
  code: {
    fontFamily: 'monospace',
    backgroundColor: '#1e293b',
    padding: '2px 6px',
    borderRadius: '4px',
    color: '#a855f7',
  },
  card: {
    backgroundColor: '#11121a',
    border: '1px solid #222533',
    borderRadius: '12px',
    padding: '24px',
  },
  cardTitle: {
    fontSize: '1.15rem',
    fontWeight: '600',
    margin: '0 0 16px 0',
    color: '#ffffff',
  },
  status: {
    color: '#94a3b8',
    fontSize: '0.9rem',
  },
  error: {
    color: '#ef4444',
    fontSize: '0.9rem',
  },
  responseBox: {
    backgroundColor: '#050508',
    border: '1px solid #222533',
    borderRadius: '8px',
    padding: '16px',
    overflowX: 'auto',
  },
  pre: {
    margin: 0,
    fontFamily: 'monospace',
    fontSize: '0.85rem',
    color: '#22c55e',
  }
};

export default Dashboard;
