import React from 'react';
import { useTheme } from '../context/ThemeContext';

const Pagination = ({ currentPage, totalPages, onPageChange }) => {
  const { theme } = useTheme();

  const buttonStyle = (active = false) => ({
    margin: '0 0.25rem',
    padding: '0.4rem 0.75rem',
    background: active ? theme.primary : theme.cardBackground,
    color: active ? theme.headerText : theme.textColor,
    border: `1px solid ${theme.borderColor}`,
    borderRadius: '6px',
    cursor: 'pointer',
    fontWeight: active ? '600' : '400',
  });

  const pages = [];
  for (let i = 1; i <= totalPages; i++) {
    pages.push(i);
  }

  return (
    <div style={{ display: 'flex', justifyContent: 'center', margin: '1rem 0' }}>
      <button
        onClick={() => onPageChange(currentPage - 1)}
        disabled={currentPage === 1}
        style={{ ...buttonStyle(), opacity: currentPage === 1 ? 0.5 : 1 }}
      >
        Prev
      </button>

      {pages.map((page) => (
        <button
          key={page}
          onClick={() => onPageChange(page)}
          style={buttonStyle(currentPage === page)}
        >
          {page}
        </button>
      ))}

      <button
        onClick={() => onPageChange(currentPage + 1)}
        disabled={currentPage === totalPages}
        style={{ ...buttonStyle(), opacity: currentPage === totalPages ? 0.5 : 1 }}
      >
        Next
      </button>
    </div>
  );
};

export default Pagination;

