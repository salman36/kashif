import React from "react";
import { Link, useLocation } from "react-router-dom";
import { useTheme } from "../context/ThemeContext";
import {
  FiHome,
  FiBriefcase,
  FiUser,
  FiMapPin,
} from "react-icons/fi";

const Sidebar = () => {
  const { theme, collapsed, toggleSidebar } = useTheme();
  const location = useLocation();

  const menuItems = [
    { to: "/dashboard", icon: <FiHome />, label: "Dashboard" },
    { to: "/companies", icon: <FiBriefcase />, label: "Companies" },
    { to: "/drivers", icon: <FiUser />, label: "Users" },
    { to: "/Cites", icon: <FiMapPin />, label: "Cites" },
    { to: "/admin/add-passenger", icon: <FiUser />, label: "Add Letter" },
  ];

  if (collapsed) return null;

  const isActive = (path) => location.pathname === path;

  return (
    <div
      className="d-flex flex-column vh-100 position-fixed top-0 start-0 p-3"
      style={{
        width: "250px",
        backgroundColor: theme.sidebarBg,
        color: theme.sidebarText || theme.textColor,
        boxShadow: theme.shadow,
        zIndex: 1050,
      }}
    >
      {/* Sidebar Header */}
      <div className="text-center border-bottom pb-3 mb-3">
        <h4 style={{ color: theme.sidebarText || theme.textColor }}>Admin Panel</h4>
      </div>

      {/* Sidebar Navigation */}
      <nav className="flex-grow-1">
        <ul className="nav flex-column">
          {menuItems.map((item) => (
            <li className="nav-item mb-2" key={item.to}>
              <Link
                to={item.to}
                className={`nav-link d-flex align-items-center rounded ${
                  isActive(item.to) ? "fw-bold" : ""
                }`}
                style={{
                  backgroundColor: isActive(item.to)
                    ? theme.sidebarActive || theme.primary
                    : "transparent",
                  color: isActive(item.to)
                    ? theme.sidebarActiveText || "#ffffff"
                    : theme.sidebarText || theme.textColor,
                  transition: "all 0.3s ease",
                  padding: "0.5rem 1rem",
                }}
                onClick={() => {
                  if (window.innerWidth < 768) toggleSidebar();
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.backgroundColor =
                    theme.sidebarHover || theme.hoverBg)
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.backgroundColor = isActive(item.to)
                    ? theme.sidebarActive || theme.primary
                    : "transparent")
                }
              >
                <span className="me-2 fs-5">{item.icon}</span>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>

      {/* Logout */}
      <div className="mt-auto">
        <button
          onClick={() => {
            localStorage.removeItem("authToken");
            window.location.href = "/login";
          }}
          className="btn w-100 d-flex align-items-center justify-content-center"
          style={{
            background: theme.danger || "#dc3545",
            color: "#ffffff",
            transition: "all 0.3s ease",
          }}
        >
          <span className="me-2 fs-5">🚪</span> Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
