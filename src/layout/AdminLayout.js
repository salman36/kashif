import React, { useState, useEffect } from 'react';
import Sidebar from '../components/Sidebar';
import Topbar from '../components/Topbar';
import { useTheme } from '../context/ThemeContext';

const AdminLayout = ({ children }) => {
  const [isMobile, setIsMobile] = useState(false);
  const { collapsed, toggleSidebar } = useTheme();

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < 768);
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div className="admin-layout" style={{ 
      display: 'flex', 
      flexDirection: isMobile ? 'column' : 'row',
      minHeight: '100vh',
      position: 'relative'
    }}>
      <Sidebar />
      <div style={{ 
        flex: 1, 
        display: 'flex', 
        flexDirection: 'column',
        marginLeft: isMobile ? 0 : 'auto',
        width: isMobile ? '100%' : 'calc(100% - 250px)'
      }}>
        <Topbar />
        <div style={{ 
          padding: isMobile ? '0px' : '0px', 
          flex: 1, 
          overflowY: 'auto',
          marginTop: isMobile ? '0' : '0'
        }}>
          {children}
        </div>
      </div>
      {/* Mobile backdrop to close sidebar */}
      {isMobile && !collapsed && (
        <div
          className="sidebar-backdrop"
          onClick={toggleSidebar}
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.35)',
            zIndex: 1040
          }}
        />
      )}
    </div>
  );
};

export default AdminLayout;