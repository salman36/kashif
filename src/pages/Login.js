// src/pages/Login.js
import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import './Login.css';

const Login = () => {
  const navigate = useNavigate();
  const { loggedIn, login } = useAuth();
  const { theme } = useTheme(); // Get current theme
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (loggedIn) {
      navigate('/dashboard');
    }
  }, [loggedIn, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault(); // Prevent default form submission
    setLoading(true);
    setError('');

    try {
      const response = await fetch(process.env.REACT_APP_API_BASE_URL+'/login', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await response.json();

      if (response.ok && data.success) {
        localStorage.setItem('authToken', data.data.access_token);
        localStorage.setItem("admin", JSON.stringify(data.data));

        login();
        navigate('/dashboard');
      } else {
        setError(data.message || 'Login failed. Please try again.');
      }
    } catch (err) {
      setError('Something went wrong. Please check your connection.');
    } finally {
      setLoading(false);
    }
  };

  // Inline styles using theme
  const styles = {
    container: {
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      backgroundColor: theme.background,
      padding: '20px'
    },
    box: {
      backgroundColor: theme.cardBackground,
      borderRadius: '8px',
      boxShadow: theme.shadow,
      padding: '2.5rem',
      width: '100%',
      maxWidth: '400px',
      borderTop: `4px solid ${theme.primary}`
    },
    title: {
      color: theme.textColor,
      textAlign: 'center',
      marginBottom: '1.5rem',
      fontSize: '1.5rem',
      fontWeight: '600'
    },
    input: {
      width: '100%',
      padding: '0.75rem 1rem',
      marginBottom: '1rem',
      borderRadius: '4px',
      border: `1px solid ${theme.borderColor}`,
      backgroundColor: theme.mode === 'dark' ? theme.cardBackground : '#fff',
      color: theme.textColor,
      fontSize: '0.9rem',
      transition: 'border-color 0.3s ease',
      ':focus': {
        outline: 'none',
        borderColor: theme.primary,
        boxShadow: `0 0 0 2px ${theme.primary}20`
      }
    },
    button: {
      width: '100%',
      padding: '0.75rem',
      borderRadius: '4px',
      border: 'none',
      backgroundColor: theme.primary,
      color: '#fff',
      fontSize: '1rem',
      fontWeight: '500',
      cursor: 'pointer',
      transition: 'background-color 0.3s ease',
      marginTop: '0.5rem',
      ':hover': {
        backgroundColor: `${theme.primary}dd`
      },
      ':disabled': {
        backgroundColor: `${theme.primary}80`,
        cursor: 'not-allowed'
      }
    },
    error: {
      color: theme.danger,
      textAlign: 'center',
      marginTop: '1rem',
      fontSize: '0.9rem'
    },
    formGroup: {
      marginBottom: '1.25rem'
    },
    label: {
      display: 'block',
      marginBottom: '0.5rem',
      color: theme.subTextColor,
      fontSize: '0.875rem',
      fontWeight: '500'
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.box}>
        <h2 style={styles.title}>Admin Login</h2>
        <form onSubmit={handleLogin}>
          <div style={styles.formGroup}>
            <label htmlFor="email" style={styles.label}>Email</label>
            <input
              id="email"
              type="email"
              placeholder="Enter your email"
              style={styles.input}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>
          <div style={styles.formGroup}>
            <label htmlFor="password" style={styles.label}>Password</label>
            <input
              id="password"
              type="password"
              placeholder="Enter your password"
              style={styles.input}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>
          <button
            type="submit"
            style={styles.button}
            disabled={loading}
          >
            {loading ? (
              <>
                <span className="spinner" style={{ 
                  display: 'inline-block',
                  width: '1rem',
                  height: '1rem',
                  border: '2px solid rgba(255,255,255,0.3)',
                  borderRadius: '50%',
                  borderTopColor: '#fff',
                  animation: 'spin 1s linear infinite',
                  marginRight: '0.5rem'
                }}></span>
                Logging in...
              </>
            ) : 'Login'}
          </button>
        </form>
        {error && <p style={styles.error}>{error}</p>}
      </div>

      {/* Add spinner animation */}
      <style>
        {`
          @keyframes spin {
            to { transform: rotate(360deg); }
          }
        `}
      </style>
    </div>
  );
};

export default Login;