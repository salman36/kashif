import React from 'react';
import { FiSearch } from 'react-icons/fi';

export const SearchBar = ({ value, onChange, placeholder, theme }) => {
  const styles = {
    container: {
      position: 'relative',
      marginBottom: '1.5rem',
      width: '100%'
    },
    iconContainer: {
      position: 'absolute',
      top: 0,
      bottom: 0,
      left: 0,
      paddingLeft: '0.75rem',
      display: 'flex',
      alignItems: 'center',
      pointerEvents: 'none'
    },
    icon: {
      color: theme.subTextColor,
      fontSize: '1rem'
    },
    input: {
      display: 'block',
      width: '20%',
      padding: '0.5rem 0.75rem 0.5rem 2.25rem',
      border: `1px solid ${theme.borderColor}`,
      borderRadius: '0.375rem',
      backgroundColor: theme.cardBackground,
      color: theme.textColor,
      fontSize: '0.875rem',
      lineHeight: '1.25rem',
      outline: 'none',
      transition: 'border-color 0.2s ease, box-shadow 0.2s ease',
      ':focus': {
        borderColor: theme.primary,
        boxShadow: `0 0 0 2px ${theme.primary}33` // 33 = 20% opacity in hex
      }
    },
    placeholder: {
      color: theme.subTextColor
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.iconContainer}>
        <FiSearch style={styles.icon} />
      </div>
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        style={{
          ...styles.input,
          '::placeholder': styles.placeholder
        }}
      />
    </div>
  );
};