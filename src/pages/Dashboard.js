// src/pages/Dashboard.js
import React, { useEffect, useState } from "react";
import { useTheme } from "../context/ThemeContext";
import companyService from "../services/companyService"; // This should point to your API service file

const Dashboard = () => {
  const { theme } = useTheme();
  const [loading, setLoading] = useState(true);
  const [dashboardData, setDashboardData] = useState({});

  useEffect(() => {
    const fetchDashboardData = async () => {
      try {
        const response = await companyService.dashboard();
        if (response.success) {
          setDashboardData(response.data);
        } else {
          console.error("Failed to fetch dashboard data");
        }
      } catch (error) {
        console.error("Error fetching dashboard data:", error);
      } finally {
        setLoading(false);
      }
    };

    fetchDashboardData();
  }, []);

  const stats = [
    {
      title: "Total Companies",
      value: dashboardData.total_company || 0,
      icon: "🏢",
      category: "primary",
      trend: "up",
    },
    {
      title: "Active Companies",
      value: dashboardData.total_active_company || 0,
      icon: "✅",
      category: "success",
      trend: "up",
    },
    {
      title: "Total Drivers",
      value: dashboardData.total_drivers || 0,
      icon: "🚗",
      category: "info",
      trend: "steady",
    },
    {
      title: "Active Drivers",
      value: dashboardData.total_active_drivers || 0,
      icon: "👤",
      category: "warning",
      trend: "up",
    },
    {
      title: "Total Trips",
      value: dashboardData.total_active_trips || 0,
      icon: "📍",
      category: "danger",
      trend: "up",
    },
  ];

  const getCategoryColor = (category) => {
    return theme[category] || theme.primary;
  };

  const getTrendIndicator = (trend) => {
    switch (trend) {
      case "up":
        return "↑";
      case "down":
        return "↓";
      default:
        return "→";
    }
  };

  if (loading) {
    return (
      <p
        style={{
          textAlign: "center",
          padding: "2rem 0",
          color: theme.textColor,
        }}
      >
        Loading dashboard...
      </p>
    );
  }

  return (
    <div
      style={{
        padding: "0 1rem",
        backgroundColor: theme.background,
        maxWidth: "auto",
        margin: "0 auto",
        position: "relative",
      }}
    >
      <h2
        style={{
          color: theme.textColor,
          marginBottom: "1.5rem",
          fontWeight: "600",
        }}
      >
        Dashboard Overview
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "24px",
          marginTop: "1rem",
        }}
      >
        {stats.map((stat, index) => (
          <div
            key={index}
            style={{
              backgroundColor: theme.cardBackground,
              borderRadius: "8px",
              boxShadow: theme.shadow,
              color: theme.textColor,
              padding: "1.5rem",
              borderLeft: `4px solid ${getCategoryColor(stat.category)}`,
              transition: "transform 0.3s ease, box-shadow 0.3s ease",
              cursor: "pointer",
            }}
            onMouseOver={(e) => {
              e.currentTarget.style.transform = "translateY(-5px)";
              e.currentTarget.style.boxShadow = "0 10px 20px rgba(0,0,0,0.1)";
            }}
            onMouseOut={(e) => {
              e.currentTarget.style.transform = "none";
              e.currentTarget.style.boxShadow = theme.shadow;
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "flex-start",
              }}
            >
              <div>
                <p
                  style={{
                    margin: 0,
                    fontSize: "0.875rem",
                    color: theme.subTextColor,
                    textTransform: "uppercase",
                    letterSpacing: "0.5px",
                    marginBottom: "0.5rem",
                  }}
                >
                  {stat.title}
                </p>
                <h3
                  style={{
                    margin: 0,
                    fontSize: "1.75rem",
                    fontWeight: "700",
                    color: theme.textColor,
                  }}
                >
                  {stat.value}
                </h3>
              </div>

              <div
                style={{
                  fontSize: "2rem",
                  color: getCategoryColor(stat.category),
                  backgroundColor: `${getCategoryColor(stat.category)}20`,
                  borderRadius: "8px",
                  width: "48px",
                  height: "48px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                {stat.icon}
              </div>
            </div>

            <div
              style={{
                marginTop: "1rem",
                display: "flex",
                alignItems: "center",
                fontSize: "0.875rem",
              }}
            >
              <span
                style={{
                  color:
                    stat.trend === "up"
                      ? theme.success
                      : stat.trend === "down"
                      ? theme.danger
                      : theme.warning,
                  marginRight: "0.5rem",
                  fontWeight: "600",
                }}
              >
                {getTrendIndicator(stat.trend)} 12%
              </span>
              <span style={{ color: theme.subTextColor }}>vs last month</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Dashboard;
