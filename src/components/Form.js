import React from 'react';
import { useTheme } from '../context/ThemeContext';

export const Input = ({
  label,
  name,
  value,
  onChange,
  type = 'text',
  required = false,
  min,
  max,
  placeholder = '',
}) => {
  const { theme } = useTheme();

  const inputStyle = {
    width: '100%',
    padding: '0.35rem 0.6rem',
    border: `1px solid ${theme.borderColor}`,
    borderRadius: '6px',
    boxShadow: theme.shadow,
    outline: 'none',
    fontSize: '0.875rem',
    backgroundColor: theme.cardBackground,
    color: theme.textColor,
    transition: 'all 0.3s ease',
    WebkitAppearance: 'none',
    appearance: 'none',
    position: 'relative',
  };

  // Specific fix for `date` input fields
  const dateInputFixStyle = type === 'date'
    ? {
        // Remove default calendar icon and add custom
        backgroundImage: `url("data:image/svg+xml;utf8,<svg fill='${encodeURIComponent(theme.textColor)}' xmlns='http://www.w3.org/2000/svg' viewBox='0 0 24 24'><path d='M7 10h5v5H7z' opacity='.3'/><path d='M19 4h-1V2h-2v2H8V2H6v2H5c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h14c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zM5 20V9h14v11H5zM7 10h5v5H7z'/></svg>")`,
        backgroundRepeat: 'no-repeat',
        backgroundPosition: 'right 0.75rem center',
        backgroundSize: '1.2rem',
        cursor: 'pointer',
      }
    : {};

  const labelStyle = {
    display: 'block',
    fontSize: '0.8rem',
    fontWeight: '500',
    color: theme.textColor,
    marginBottom: '0.15rem',
  };

  return (
    <div style={{ marginBottom: '0.1rem' }}>
      <label htmlFor={name} style={labelStyle}>
        {label}
        {required && <span style={{ color: theme.danger, marginLeft: '0.15rem' }}>*</span>}
      </label>
      <input
        type={type}
        name={name}
        id={name}
        value={value}
        onChange={onChange}
        required={required}
        min={min}
        max={max}
        placeholder={placeholder}
        style={{ ...inputStyle, ...dateInputFixStyle }}
        onFocus={(e) => (e.target.style.borderColor = theme.primary)}
        onBlur={(e) => (e.target.style.borderColor = theme.borderColor)}
      />
    </div>
  );
};


export const Select = ({ label, name, value, onChange, options, required = false }) => {
    const { theme } = useTheme();

    return (
        <div style={{ marginBottom: '0.6rem' }}>
            <label htmlFor={name} style={{ display: 'flex', fontSize: '0.8rem', fontWeight: '500', color: theme.textColor, marginBottom: '0.25rem' }}>
                {label}
                {required && <span style={{ color: theme.danger, marginLeft: '0.25rem' }}>*</span>}
            </label>
            <select
                name={name}
                id={name}
                value={value}
                onChange={onChange}
                required={required}
                style={{
                    width: '100%',
                    padding: '0.4rem 0.6rem',
                    border: `1px solid ${theme.borderColor}`,
                    borderRadius: '6px',
                    outline: 'none',
                    fontSize: '0.875rem',
                    background: theme.cardBackground,
                    color: theme.textColor,
                }}
            >
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export const FileInput = ({ label, name, onChange, preview, currentFile, accept = 'image/*' }) => {
    const { theme } = useTheme();

    return (
        <div style={{ marginBottom: '0.6rem' }}>
            <label style={{ display: 'block', fontSize: '0.8rem', fontWeight: '500', color: theme.textColor, marginBottom: '0.25rem' }}>
                {label}
            </label>
            <div style={{ display: 'flex', alignItems: 'center' }}>
                <label
                    style={{
                        display: 'inline-block',
                        cursor: 'pointer',
                        backgroundColor: theme.primary,
                        color: theme.headerText,
                        padding: '0.4rem 0.75rem',
                        borderRadius: '6px',
                        transition: 'background-color 0.2s ease',
                    }}
                >
                    Upload
                    <input
                        type="file"
                        name={name}
                        onChange={onChange}
                        accept={accept}
                        style={{ display: 'none' }}
                    />
                </label>
                {(preview || currentFile) && (
                    <img
                        src={preview || currentFile}
                        alt="Preview"
                        style={{
                            marginLeft: '1rem',
                            height: '52px',
                            borderRadius: '6px',
                            border: `1px solid ${theme.borderColor}`,
                        }}
                    />
                )}
            </div>
        </div>
    );
};


export const RadioButton = ({ label, name, options, value, onChange, required = false }) => {
    const { theme } = useTheme();

    return (
        <div style={{ marginBottom: '1rem' }}>
            <span style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', color: theme.textColor, marginBottom: '0.25rem' }}>
                {label}
                {required && <span style={{ color: theme.danger, marginLeft: '0.25rem' }}>*</span>}
            </span>
            {options.map((option) => (
                <label key={option.value} style={{ display: 'block', marginBottom: '0.25rem', color: theme.textColor }}>
                    <input
                        type="radio"
                        name={name}
                        value={option.value}
                        checked={value === option.value}
                        onChange={onChange}
                        style={{ marginRight: '0.5rem' }}
                    />
                    {option.label}
                </label>
            ))}
        </div>
    );
};

export const Checkbox = ({ label, name, checked, onChange }) => {
    const { theme } = useTheme();

    return (
        <div style={{ marginBottom: '0.6rem' }}>
            <label style={{ fontSize: '0.8rem', fontWeight: '500', color: theme.textColor }}>
                <input
                    type="checkbox"
                    name={name}
                    checked={checked}
                    onChange={onChange}
                    style={{ marginRight: '0.5rem' }}
                />
                {label}
            </label>
        </div>
    );
};
export const Textarea = ({ label, name, value, onChange, required = false, rows = 3, placeholder = '' }) => {
    const { theme } = useTheme();

    return (
        <div style={{ marginBottom: '0.1rem' }}>
            <label
                htmlFor={name}
                style={{
                    display: 'block',
                    fontSize: '0.8rem',
                    fontWeight: '500',
                    color: theme.textColor,
                    marginBottom: '0.15rem',
                }}
            >
                {label}
                {required && <span style={{ color: theme.danger, marginLeft: '0.25rem' }}>*</span>}
            </label>
            <textarea
                id={name}
                name={name}
                value={value}
                onChange={onChange}
                required={required}
                rows={rows}
                placeholder={placeholder}
                style={{
                    width: '100%',
                    padding: '0.4rem 0.5rem',
                    border: `1px solid ${theme.borderColor}`,
                    borderRadius: '6px',
                    outline: 'none',
                    fontSize: '0.875rem',
                    background: theme.cardBackground,
                    color: theme.textColor,
                    resize: 'vertical', // or 'none' to disable resizing
                }}
            />
        </div>
    );
};

