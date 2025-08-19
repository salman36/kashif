// src/components/ThemeSwitcher.js
import React from 'react';
import { useTheme } from '../context/ThemeContext';

const ThemeSwitcher = () => {
  const { updateTheme } = useTheme();

  const handleLightMode = () => {
    updateTheme({
      sidebarBg: '#ffffff',
      topbarBg: '#f1f1f1',
      textColor: '#000000',
      buttonBg: '#007bff',
    });
  };

  const handleDarkMode = () => {
    updateTheme({
      sidebarBg: '#2c3e50',
      topbarBg: '#34495e',
      textColor: '#ffffff',
      buttonBg: '#e74c3c',
    });
  };

  return (
    <div style={{ marginTop: '20px' }}>
      <button onClick={handleLightMode}>Light Mode</button>
      <button onClick={handleDarkMode} style={{ marginLeft: '10px' }}>Dark Mode</button>
    </div>
  );
};

export default ThemeSwitcher;
