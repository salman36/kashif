import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useTheme } from '../../context/ThemeContext';
import { FiHome, FiFileText } from 'react-icons/fi';

const Sidebar = () => {
  const { theme, collapsed, setCollapsed } = useTheme();
  const location = useLocation();
  const [isMobile, setIsMobile] = useState(window.innerWidth < 768);

  // Resize logic
  useEffect(() => {
    const handleResize = () => {
      const mobile = window.innerWidth < 768;
      setIsMobile(mobile);
      if (!mobile) setCollapsed(false);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [setCollapsed]);

  // Collapse on route change (mobile only)
  useEffect(() => {
    if (isMobile) setCollapsed(true);
  }, [location.pathname, isMobile, setCollapsed]);

  if (collapsed) return null;

  const isActive = (path) => location.pathname === path;

  return (
    <div
      className="position-fixed top-0 start-0 vh-100 shadow d-flex flex-column"
      style={{
        width: '250px',
        backgroundColor: theme.sidebarBg,
        color: theme.sidebarText || theme.textColor,
        zIndex: 1050,
        transition: 'all 0.3s ease',
        padding: '1rem',
      }}
    >
      {/* Header */}
      <div className="text-center border-bottom pb-3 mb-3">
        <h5 className="m-0" style={{ color: theme.sidebarText || theme.textColor }}>
          Driver Panel
        </h5>
      </div>

      {/* Navigation */}
      <nav className="flex-grow-1">
        <ul className="nav flex-column">
          <li className="nav-item mb-2">
            <Link
              to="/driver/dashboard"
              className={`nav-link d-flex align-items-center rounded ${
                isActive('/driver/dashboard') ? 'fw-semibold' : ''
              }`}
              style={{
                backgroundColor: isActive('/driver/dashboard')
                  ? theme.sidebarActive || theme.primary
                  : 'transparent',
                color: isActive('/driver/dashboard')
                  ? theme.sidebarActiveText || '#ffffff'
                  : theme.sidebarText || theme.textColor,
              }}
            >
              <FiHome className="me-2 fs-5" />
              Dashboard
            </Link>
          </li>
          <li className="nav-item mb-2">
            <Link
              to="/driver/driver-latter"
              className={`nav-link d-flex align-items-center rounded ${
                isActive('/driver/driver-latter') ? 'fw-semibold' : ''
              }`}
              style={{
                backgroundColor: isActive('/driver/driver-latter')
                  ? theme.sidebarActive || theme.primary
                  : 'transparent',
                color: isActive('/driver/driver-latter')
                  ? theme.sidebarActiveText || '#ffffff'
                  : theme.sidebarText || theme.textColor,
              }}
            >
              <FiFileText className="me-2 fs-5" />
              Driver Letters
            </Link>
          </li>
        </ul>
      </nav>

      {/* Logout */}
      <div className="mt-auto pt-3 border-top">
        <button
          onClick={() => {
            localStorage.removeItem('driverToken');
            window.location.href = '/driver/login';
          }}
          className="btn w-100 d-flex align-items-center justify-content-center"
          style={{
            backgroundColor: theme.danger || '#dc3545',
            color: '#ffffff',
          }}
        >
          <span className="me-2 fs-5">🚪</span>
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
