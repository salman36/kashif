import React, { useState } from "react";
import { useTheme } from "../context/ThemeContext";
import { Dropdown } from "react-bootstrap";
import {
  FiUser,
  FiLock,
  FiLogOut,
  FiSun,
  FiMoon,
  FiFeather,
  FiEdit, // ✅ Missing import added
} from "react-icons/fi";
import EditProfileModal from "./EditProfileModal";
import ChangePasswordModal from "./ChangePasswordModal";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";

const Topbar = () => {
  const { theme, toggleTheme, toggleSidebar } = useTheme();
  const [showEditModal, setShowEditModal] = useState(false);
  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const navigate = useNavigate();

  const admininfo = JSON.parse(localStorage.getItem("admin"));
  const adminName = admininfo?.user?.name || "Admin";

  const handleThemeChange = (e) => {
    toggleTheme(e.target.value);
  };

  return (
    <>
      <style>{`
        .dropdown-item:hover {
          background-color: rgba(0, 0, 0, 0.05);
        }
      `}</style>
      <ToastContainer />
      <nav
        className="navbar navbar-expand-lg sticky-top px-3"
        style={{
          backgroundColor: theme.topbarBg,
          boxShadow: theme.shadow,
          color: theme.headerText || theme.textColor,
          zIndex: 1001,
        }}
      >
        <div className="container-fluid d-flex justify-content-between align-items-center">
          {/* Left - Logo/Title */}
          <div className="d-flex align-items-center">
            <button
              className="btn btn-sm me-3 fs-4"
              style={{ color: theme.headerText || theme.textColor }}
              onClick={toggleSidebar}
            >
              ☰
            </button>
            <h4
              className="mb-0"
              style={{ color: theme.headerText || theme.textColor }}
            >
              Admin Dashboard
            </h4>
          </div>

          {/* Right - Actions */}
          <div className="d-flex align-items-center gap-3">
            {/* Theme Selector */}
            <Dropdown align="end">
              <Dropdown.Toggle
                variant="link"
                className="text-decoration-none d-flex align-items-center"
                style={{
                  backgroundColor: theme.cardBackground,
                  color: theme.textColor,
                  borderColor: "#ccc",
                  fontWeight: 500,
                  fontSize: "1rem",
                  cursor: "pointer",
                }}
              >
                {theme.mode === "light" && <FiSun className="me-2" />}
                {theme.mode === "dark" && <FiMoon className="me-2" />}
                {theme.mode === "colorful" && <FiFeather className="me-2" />}
                {(theme.mode || "Light").charAt(0).toUpperCase() +
                  (theme.mode || "Light").slice(1)}
              </Dropdown.Toggle>

              <Dropdown.Menu
                className="shadow-sm"
                style={{
                  backgroundColor: theme.cardBackground,
                  color: theme.textColor,
                  border: `1px solid ${theme.borderColor || "#ccc"}`,
                  minWidth: "160px",
                }}
              >
                <Dropdown.Item
                  as="button"
                  className="d-flex align-items-center py-2"
                  style={{ color: theme.textColor }}
                  onClick={() =>
                    handleThemeChange({ target: { value: "light" } })
                  }
                >
                  <FiSun className="me-2" /> Light
                </Dropdown.Item>
                <Dropdown.Item
                  as="button"
                  className="d-flex align-items-center py-2"
                  style={{ color: theme.textColor }}
                  onClick={() =>
                    handleThemeChange({ target: { value: "dark" } })
                  }
                >
                  <FiMoon className="me-2" /> Dark
                </Dropdown.Item>
                <Dropdown.Item
                  as="button"
                  className="d-flex align-items-center py-2"
                  style={{ color: theme.textColor }}
                  onClick={() =>
                    handleThemeChange({ target: { value: "colorful" } })
                  }
                >
                  <FiFeather className="me-2" /> Colorful
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>

            {/* Profile Dropdown */}
            <Dropdown align="end">
              <Dropdown.Toggle
                variant="link"
                className="text-decoration-none d-flex align-items-center"
                style={{
                  color: theme.headerText,
                  fontWeight: 500,
                  fontSize: "1rem",
                  cursor: "pointer",
                }}
              >
                <FiUser className="me-2" />
                {adminName}
              </Dropdown.Toggle>

              <Dropdown.Menu
                className="shadow-sm"
                style={{
                  backgroundColor: theme.cardBackground,
                  color: theme.textColor,
                  border: `1px solid ${theme.borderColor || "#ccc"}`,
                  minWidth: "180px",
                }}
              >
                <Dropdown.Item
                  as="button"
                  className="d-flex align-items-center py-2"
                  style={{ color: theme.textColor }}
                  onClick={() => setShowEditModal(true)}
                >
                  <FiEdit className="me-2" />
                  Edit Profile
                </Dropdown.Item>

                <Dropdown.Item
                  as="button"
                  className="d-flex align-items-center py-2"
                  style={{ color: theme.textColor }}
                  onClick={() => setShowPasswordModal(true)}
                >
                  <FiLock className="me-2" />
                  Change Password
                </Dropdown.Item>

                <Dropdown.Divider />

                <Dropdown.Item
                  as="button"
                  className="d-flex align-items-center py-2 text-danger"
                  onClick={() => {
                    localStorage.removeItem("authToken");
                    window.location.href = "/login";
                  }}
                >
                  <FiLogOut className="me-2" />
                  Logout
                </Dropdown.Item>
              </Dropdown.Menu>
            </Dropdown>
          </div>
        </div>
      </nav>

      {/* Modals */}
      <EditProfileModal
        show={showEditModal}
        handleClose={() => setShowEditModal(false)}
      />
      <ChangePasswordModal
        show={showPasswordModal}
        handleClose={() => setShowPasswordModal(false)}
      />
    </>
  );
};

export default Topbar;
