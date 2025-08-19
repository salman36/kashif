import React from 'react';

export const StatusBadge = ({ status, theme }) => {
  // Get status colors from theme
  const getStatusStyle = () => {
    const baseStyle = {
      padding: '0.25rem 0.5rem',
      fontSize: '0.75rem',
      fontWeight: 600,
      borderRadius: '9999px',
      display: 'inline-block'
    };

    switch (status) {
      case 'active':
        return {
          ...baseStyle,
          backgroundColor: theme.success + '33', // Add 20% opacity (hex 33)
          color: theme.success
        };
      case 'inactive':
        return {
          ...baseStyle,
          backgroundColor: theme.danger + '33',
          color: theme.danger
        };
      case 'pending':
        return {
          ...baseStyle,
          backgroundColor: theme.warning + '33',
          color: theme.warning
        };
      default:
        return {
          ...baseStyle,
          backgroundColor: theme.secondary + '33',
          color: theme.secondary
        };
    }
  };

  const formatStatusText = (status) => {
    return status.charAt(0).toUpperCase() + status.slice(1);
  };

  return (
    <span style={getStatusStyle()}>
      {formatStatusText(status)}
    </span>
  );
};