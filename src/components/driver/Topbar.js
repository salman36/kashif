import React, { useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import ChangePasswordModal from "./ChangePasswordModal";
import { Dropdown } from "react-bootstrap";
import { FiUser, FiLock, FiLogOut ,FiSun, FiMoon, FiFeather} from "react-icons/fi";
import { toast, ToastContainer } from "react-toastify";

const Topbar = () => {
  const { theme, toggleTheme, toggleSidebar } = useTheme();
  const [showPasswordModal, setShowPasswordModal] = useState(false);

  const driverInfo = JSON.parse(localStorage.getItem("driverInfo"));
  const driverName = driverInfo?.name || "Driver";

  const handleThemeChange = (e) => {
    toggleTheme(e.target.value);
  };

  const handleLogout = () => {
    localStorage.removeItem("driverInfo");
    localStorage.removeItem("driverToken");
    toast.success("Logged out successfully");
    setTimeout(() => {
      window.location.href = "/driver/login";
    }, 1000);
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
        className="navbar navbar-expand-lg sticky-top px-3 shadow-sm"
        style={{
          backgroundColor: theme.topbarBg,
          color: theme.headerText || theme.textColor,
          zIndex: 1001,
        }}
      >
        <div className="container-fluid d-flex justify-content-between align-items-center">
          {/* Left - Sidebar toggle & title */}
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
              Driver Dashboard
            </h4>
          </div>

          {/* Right - Theme + Profile Dropdown */}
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
                }}
              >
                {theme.mode === "light" && <FiSun className="me-2" />}
                {theme.mode === "dark" && <FiMoon className="me-2" />}
                {theme.mode === "colorful" && <FiFeather className="me-2" />}
                {theme.mode.charAt(0).toUpperCase() + theme.mode.slice(1)}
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

            {/* Dropdown */}
            <Dropdown align="end">
              <Dropdown.Toggle
                variant="link"
                className="text-decoration-none d-flex align-items-center"
                style={{
                  color: theme.headerText,
                  fontWeight: 500,
                  fontSize: "1rem",
                }}
              >
                <FiUser className="me-2" />
                {driverName}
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
                  onClick={() => setShowPasswordModal(true)}
                >
                  <FiLock className="me-2" />
                  Change Password
                </Dropdown.Item>

                <Dropdown.Divider />

                <Dropdown.Item
                  as="button"
                  className="d-flex align-items-center py-2 text-danger"
                  onClick={handleLogout}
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
      <ChangePasswordModal
        show={showPasswordModal}
        handleClose={() => setShowPasswordModal(false)}
      />
    </>
  );
};

export default Topbar;
