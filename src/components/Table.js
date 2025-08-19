import React from "react";

// Table Wrapper Component
export const Table = ({ children, theme, style = {} }) => {
  const tableStyles = {
    container: {
      overflowX: "auto",
      WebkitOverflowScrolling: "touch", // Smooth scrolling on iOS
      width: "100%",
      marginBottom: "1rem",
      borderRadius: "0.375rem",
      boxShadow: theme?.shadow,
    },
    table: {
      width: "100%",
      minWidth: "600px", // Triggers scroll on small screens
      borderCollapse: "collapse",
      backgroundColor: theme?.cardBackground,
      color: theme?.textColor,
      border: `1px solid ${theme?.borderColor}`,
    },
  };

  return (
    <div style={{ ...tableStyles.container, ...style }}>
      <table style={tableStyles.table}>{children}</table>
    </div>
  );
};

// Table Header
export const TableHeader = ({ children, theme }) => (
  <thead
    style={{
      backgroundColor:
        theme?.mode === "dark" ? theme?.sidebarHover : theme?.hoverBg,
      borderBottom: `1px solid ${theme?.borderColor}`,
    }}
  >
    {children}
  </thead>
);

// Table Body
export const TableBody = ({ children, theme }) => (
  <tbody style={{ backgroundColor: theme?.cardBackground }}>{children}</tbody>
);

// Table Row
export const TableRow = ({ children, theme, style = {} }) => (
  <tr
    style={{
      borderBottom: `1px solid ${theme?.borderColor}`,
      transition: "background-color 0.2s ease",
      ...style,
    }}
  >
    {children}
  </tr>
);

// Table Cell
export const TableCell = ({
  children,
  header = false,
  theme,
  colSpan,
  style = {},
}) => {
  const baseStyle = {
    padding: "0.75rem 1rem",
    textAlign: "left",
    whiteSpace: "nowrap",
    verticalAlign: "middle",
  };

  const finalStyle = header
    ? {
        ...baseStyle,
        fontSize: "0.75rem",
        fontWeight: 600,
        color: theme?.subTextColor || "#888",
        letterSpacing: "0.05em",
      }
    : {
        ...baseStyle,
        fontSize: "0.875rem",
        color: theme?.textColor || "#444",
      };

  return (
    <td colSpan={colSpan} style={{ ...finalStyle, ...style }}>
      {children}
    </td>
  );
};

// Table Actions
export const TableActions = ({ children, style = {} }) => (
  <div
    style={{
      display: "flex",
      flexWrap: "wrap",
      gap: "0.5rem",
      alignItems: "center",
      ...style,
    }}
  >
    {children}
  </div>
);
