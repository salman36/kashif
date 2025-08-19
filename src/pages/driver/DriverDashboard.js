import React, { useEffect, useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import driverService from "../../services/driverService";

const DriverDashboard = () => {
  const { theme } = useTheme();

  const [loading, setLoading] = useState(true);
  const [driverInfo, setDriverInfo] = useState({});

  // Get driver ID from localStorage
  const localDriver = JSON.parse(localStorage.getItem("driverInfo") || "{}");

  useEffect(() => {
    const fetchDriverDashboard = async () => {
      try {
        const response = await driverService.dashboard(localDriver.id);
        setDriverInfo(response.data);
      } catch (error) {
        console.error("Error fetching driver dashboard:", error);
      } finally {
        setLoading(false);
      }
    };

    if (localDriver.id) {
      fetchDriverDashboard();
    } else {
      setLoading(false); // avoid infinite loading
    }
  }, [localDriver.id]);

  const stats = [
    {
      title: "Total Trips",
      value: driverInfo.total_trips || 0,
      icon: "🚗",
      category: "primary",
      trend: "up",
    },
    {
      title: "Completed Trips",
      value: driverInfo.total_completed_trip || 0,
      icon: "✅",
      category: "success",
      trend: "steady",
    },
    {
      title: "Pending Requests",
      value: driverInfo.total_pending_trip || 0,
      icon: "⏳",
      category: "warning",
      trend: "down",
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
    <div style={{ padding: "2rem" }}>
      <h2
        style={{
          color: theme.textColor,
          marginBottom: "1.5rem",
          fontWeight: "600",
        }}
      >
        Welcome, {driverInfo.name || localDriver.name || "Driver"}!
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
          gap: "24px",
          marginTop: "1rem",
        }}
      >
        {stats.map((stat, index) => {
          const categoryColor = getCategoryColor(stat.category);
          const trendIndicator = getTrendIndicator(stat.trend);

          return (
            <div
              key={index}
              style={{
                backgroundColor: theme.cardBackground,
                borderRadius: "8px",
                boxShadow: theme.shadow,
                color: theme.textColor,
                padding: "1.5rem",
                borderLeft: `4px solid ${categoryColor}`,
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
                    color: categoryColor,
                    backgroundColor: `${categoryColor}20`,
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
                  {trendIndicator} 12%
                </span>
                <span style={{ color: theme.subTextColor }}>vs last month</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DriverDashboard;
