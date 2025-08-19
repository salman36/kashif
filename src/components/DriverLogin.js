import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import driverAuthService from "../services/driverAuthService";
import { useTheme } from "../context/ThemeContext";
import { Input } from "./Form";
import { Button } from "./Button";

const DriverLogin = () => {
  const { theme } = useTheme();
  const [carNumber, setCarNumber] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!carNumber.trim() || !password.trim()) {
      toast.error("Please enter both car number and password");
      return;
    }

    setLoading(true);

    try {
      const response = await driverAuthService.loginWithCarNumber({
        car_number: carNumber,
        password: password,
      });

      const access_token = response.data.access_token;
      const driver = response.data.driver;

      localStorage.setItem("driverToken", access_token);
      localStorage.setItem("driverInfo", JSON.stringify(driver));

      toast.success("Login successful");
      window.location.reload();
    } catch (error) {
      const errorMsg =
        error?.response?.data?.message ||
        error.message ||
        "Login failed. Please check your credentials.";
      toast.error(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        backgroundColor: theme.background,
      }}
    >
      <div
        style={{
          backgroundColor: theme.cardBackground,
          padding: "2rem",
          borderRadius: "8px",
          boxShadow: theme.shadow,
          width: "100%",
          maxWidth: "400px",
        }}
      >
        <h2
          style={{
            color: theme.textColor,
            textAlign: "center",
            marginBottom: "1.5rem",
            fontSize: "1.5rem",
            fontWeight: "600",
          }}
        >
          Driver Login
        </h2>
        <form onSubmit={handleSubmit}>
          <div style={{ marginBottom: "1.5rem" }}>
            <label
              style={{
                display: "block",
                color: theme.textColor,
                marginBottom: "0.5rem",
                fontSize: "0.875rem",
              }}
              htmlFor="carNumber"
            >
              Car Number
            </label>
            <Input
              type="text"
              id="carNumber"
              name="carNumber"
              value={carNumber}
              onChange={(e) => setCarNumber(e.target.value)}
              placeholder="e.g. ABC1234"
              required
              autoFocus
              theme={theme}
            />
          </div>

          <div style={{ marginBottom: "1.5rem" }}>
            <label
              style={{
                display: "block",
                color: theme.textColor,
                marginBottom: "0.5rem",
                fontSize: "0.875rem",
              }}
              htmlFor="password"
            >
              Password
            </label>
            <Input
              type="password"
              id="password"
              name="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              required
              theme={theme}
            />
          </div>

          <Button
            type="submit"
            loading={loading}
            fullWidth
            color="primary"
            theme={theme}
          >
            {loading ? "Logging in..." : "Login"}
          </Button>
        </form>
      </div>
      <ToastContainer
        position="top-center"
        autoClose={3000}
        theme={theme.mode === "dark" ? "dark" : "light"}
      />
    </div>
  );
};

export default DriverLogin;
