import React from 'react';

const rowStyle = {
  display: 'flex',
  flexWrap: 'wrap',
  gap: '1rem',
  marginBottom: '1rem',
};

const FormRow = ({ children }) => {
  const styledChildren = React.Children.map(children, child => (
    <div
      style={{
        flex: '1 1 calc(30% - 1rem)', // Like col-md-4
        maxWidth: 'calc(30% - 1rem)',
        minWidth: '250px', // fallback for very small screens
        margin: '1px',
        padding: '10px',
      }}
      className="form-field-wrapper"
    >
      {child}
    </div>
  ));

  return <div style={rowStyle}>{styledChildren}</div>;
};

export default FormRow;
