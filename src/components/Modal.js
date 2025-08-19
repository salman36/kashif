import React from "react";
import { FiX } from "react-icons/fi";

export const Modal = ({ isOpen, onClose, title, children, theme, size = "md" }) => {
  if (!isOpen) return null;

  const getSizeStyles = (size) => {
    switch (size) {
      case "sm":
        return { width: "300px", maxWidth: "90%" };
      case "md":
        return { width: "500px", maxWidth: "95%" };
      case "lg":
        return { width: "800px", maxWidth: "98%" };
      case "xl":
        return { width: "1000px", maxWidth: "100%" };
      case "full":
        return { width: "100%", height: "100%", borderRadius: "0" };
      default:
        return { width: "500px", maxWidth: "95%" };
    }
  };

  const sizeStyles = getSizeStyles(size);

  const styles = {
    overlay: {
      position: "fixed",
      top: 0,
      left: 0,
      width: "100vw",
      height: "100vh",
      backgroundColor: "rgba(0, 0, 0, 0.5)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      zIndex: 9999,
      padding: "1rem",
    },
    modalContainer: {
      ...sizeStyles,
      maxHeight: "90vh",
      overflowY: "auto",
      backgroundColor: theme.cardBackground,
      borderRadius: size === "full" ? "0" : "0.5rem",
      boxShadow: theme.shadow,
      padding: "1rem",
      position: "relative",
    },
    header: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      marginBottom: "1rem",
    },
    title: {
      fontSize: "1.25rem",
      fontWeight: "600",
      color: theme.textColor,
      margin: 0,
    },
    closeButton: {
      background: "transparent",
      border: "none",
      cursor: "pointer",
      color: theme.subTextColor,
    },
    content: {
      overflowX: "auto",
    },
  };

  return (
    <div style={styles.overlay}>
      <div style={styles.modalContainer}>
        <div style={styles.header}>
          <h3 style={styles.title}>{title}</h3>
          <button onClick={onClose} style={styles.closeButton}>
            <FiX size={24} />
          </button>
        </div>
        <div style={styles.content}>{children}</div>
      </div>
    </div>
  );
};
