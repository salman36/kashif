import React from 'react';
import PropTypes from 'prop-types';

export const Button = ({
  children,
  onClick,
  type = 'button',
  variant = 'primary',
  icon,
  loading = false,
  disabled = false,
  fullWidth = false,
  theme = {},
  color = 'primary'
}) => {
  // Default theme fallback
  const safeTheme = {
    primary: '#3c8dbc',
    secondary: '#6c757d',
    textColor: '#495057',
    subTextColor: '#6c757d',
    hoverBg: '#f8f9fa',
    borderColor: '#dee2e6',
    sidebarHover: '#1e282c',
    sidebarActive: '#3c8dbc',
    mode: 'light',
    ...theme // Override defaults with provided theme
  };

  const getVariantStyles = () => {
    const base = {
      marginTop:'12px',
      display: 'inline-flex',
      alignItems: 'center',
      justifyContent: 'center',
      borderRadius: '0.375rem',
      fontWeight: 500,
      outline: 'none',
      transition: 'background-color 0.2s ease, color 0.2s ease',
      cursor: disabled || loading ? 'not-allowed' : 'pointer',
      opacity: disabled || loading ? 0.7 : 1,
      width: fullWidth ? '100%' : 'auto',
      ':focus': {
        boxShadow: `0 0 0 2px ${safeTheme.primary}33`
      }
    };

    switch (variant) {
      case 'primary':
        return {
          ...base,
          backgroundColor: safeTheme[color] || safeTheme.primary,
          color: '#ffffff',
          padding: '0.5rem 1rem',
          ':hover': {
            backgroundColor: `${safeTheme[color] || safeTheme.primary}CC`
          }
        };
      case 'secondary':
        return {
          ...base,
          backgroundColor: safeTheme.mode === 'dark' ? safeTheme.secondary : safeTheme.hoverBg,
          color: safeTheme.textColor,
          padding: '0.5rem 1rem',
          ':hover': {
            backgroundColor: safeTheme.mode === 'dark' ? safeTheme.sidebarHover : safeTheme.borderColor
          }
        };
      case 'text':
        return {
          ...base,
          backgroundColor: 'transparent',
          color: safeTheme.primary,
          padding: '0.5rem 1rem',
          ':hover': {
            color: safeTheme.mode === 'dark' ? safeTheme.sidebarActive : safeTheme.primary
          }
        };
      case 'icon':
        return {
          ...base,
          backgroundColor: 'transparent',
          color: safeTheme.subTextColor,
          padding: '0.5rem',
          borderRadius: '50%',
          ':hover': {
            backgroundColor: safeTheme.mode === 'dark' ? safeTheme.sidebarHover : safeTheme.hoverBg,
            color: safeTheme.textColor
          }
        };
      default:
        return base;
    }
  };

  const spinnerStyles = {
    animation: 'spin 1s linear infinite',
    marginRight: '0.5rem',
    width: '1rem',
    height: '1rem',
    '@keyframes spin': {
      from: { transform: 'rotate(0deg)' },
      to: { transform: 'rotate(360deg)' }
    }
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      style={getVariantStyles()}
    >
      {loading ? (
        <span style={{ display: 'flex', alignItems: 'center' }}>
          <svg style={spinnerStyles} xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
            <circle style={{ opacity: 0.25 }} cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
            <path style={{ opacity: 0.75 }} fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
          </svg>
          Processing...
        </span>
      ) : (
        <>
          {icon && <span style={{ marginRight: children ? '0.5rem' : 0 }}>{icon}</span>}
          {children}
        </>
      )}
    </button>
  );
};

Button.propTypes = {
  theme: PropTypes.object.isRequired,
  // ... other prop type definitions
};