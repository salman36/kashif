// src/services/driverAuthService.js
import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

const driverAuthService = {
  loginWithCarNumber: async ({ car_number, password }) => {
    try {
      const response = await fetch(
        `${process.env.REACT_APP_API_BASE_URL}/driver/login`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Accept: "application/json",
          },
          body: JSON.stringify({
            car_number,
            password,
          }),
        }
      );

      const data = await response.json();

      if (!response.ok) {
        throw data;
      }

      return data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  getDriverProfile: async () => {
    const token = localStorage.getItem("driverToken");
    try {
      const response = await axios.get(`${API_BASE_URL}/drivers/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      return response.data;
    } catch (error) {
      throw error.response?.data || error;
    }
  },

  logout: () => {
    localStorage.removeItem("driverToken");
    localStorage.removeItem("driverInfo");
  },
};

export default driverAuthService;
