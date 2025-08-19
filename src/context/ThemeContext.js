import React, { createContext, useContext, useState, useEffect } from "react";
import {
  lightThemeColors,
  darkThemeColors,
  colorfulThemeColors,
  modernThemeColors,
  elegantThemeColors,
} from "../utils/colors";

// Base fallback
const defaultTheme = {
  ...lightThemeColors,
  mode: "light",
  subTextColor: lightThemeColors.subTextColor,
  textColor: lightThemeColors.textColor,
  background: lightThemeColors.background,
};

const ThemeContext = createContext();

export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(defaultTheme);
  const [collapsed, setCollapsed] = useState(() => {
    if (typeof window === 'undefined') return false;
    return window.innerWidth < 768;
  });

  // Load saved theme from localStorage on mount
  useEffect(() => {
    const savedTheme = localStorage.getItem("app-theme");
    if (savedTheme) {
      try {
        const parsedTheme = JSON.parse(savedTheme);
        // Ensure all keys are present
        setTheme({ ...defaultTheme, ...parsedTheme });
      } catch (error) {
        console.error("Failed to parse saved theme:", error);
        setTheme(defaultTheme);
      }
    }
  }, []);

  // Auto-manage sidebar collapsed state based on viewport
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const handleResize = () => {
      const isMobile = window.innerWidth < 768;
      setCollapsed((prev) => (isMobile ? true : prev));
      if (!isMobile) setCollapsed(false);
    };
    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  // Toggle between theme styles
  const toggleTheme = (selectedMode) => {
    let newTheme = defaultTheme;

    switch (selectedMode) {
      case "dark":
        newTheme = { ...darkThemeColors };
        break;
      case "colorful":
        newTheme = { ...colorfulThemeColors };
        break;
      case "modern":
        newTheme = { ...modernThemeColors };
        break;
      case "elegant":
        newTheme = { ...elegantThemeColors };
        break;
      default:
        newTheme = { ...lightThemeColors };
    }

    // Include `mode` to help select box work
    const finalTheme = { ...defaultTheme, ...newTheme, mode: selectedMode };

    setTheme(finalTheme);
    localStorage.setItem("app-theme", JSON.stringify(finalTheme));
  };

  // Sidebar toggle handler
  const toggleSidebar = () => setCollapsed((prev) => !prev);

  return (
    <ThemeContext.Provider
      value={{
        theme,
        toggleTheme,
        collapsed,
        toggleSidebar,
        setCollapsed, // ✅ This makes it available in Sidebar and Topbar
      }}
    >
      {children}
    </ThemeContext.Provider>
  );
};

// Hook to use theme context safely
export const useTheme = () => {
  const context = useContext(ThemeContext);
  if (!context) {
    console.warn("useTheme must be used within a ThemeProvider");
    return {
      theme: defaultTheme,
      toggleTheme: () => {},
      collapsed: false,
      toggleSidebar: () => {},
    };
  }
  return context;
};
