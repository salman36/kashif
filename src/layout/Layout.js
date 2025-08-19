// src/layout/Layout.js
import React, { useEffect, useState } from 'react';
import { useTheme } from '../context/ThemeContext';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';

const Layout = ({ children }) => {
  const { theme, collapsed, toggleSidebar } = useTheme(); // Get collapsed state from ThemeContext
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const handleResize = () => setIsMobile(window.innerWidth < 768);
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div style={{ display: 'flex', height: '100vh', backgroundColor: theme.background, position: 'relative' }}>
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content Area */}
      <div
        style={{
          flex: 1,
          marginLeft: isMobile ? 0 : (collapsed ? '20px' : '250px'), // No push on mobile, desktop adjusts
          padding: '0px',
          backgroundColor: theme.cardBackground,
          color: theme.textColor,
          transition: 'margin-left 0.3s ease', // Smooth transition when collapsing the sidebar
        }}
      >
        {/* Topbar */}
        <Topbar />

        {/* Page Content */}
        <div style={{ padding: '20px', backgroundColor: theme.cardBackground }}>
          {children}
        </div>
      </div>
      {isMobile && !collapsed && (
        <div
          className="sidebar-backdrop"
          onClick={toggleSidebar}
          style={{ position: 'fixed', inset: 0, background: 'rgba(0,0,0,0.35)', zIndex: 1040 }}
        />
      )}
    </div>
  );
};

export default Layout;
