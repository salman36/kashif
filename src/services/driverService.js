import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

// Axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
  withCredentials: true,
});

// Request Interceptor
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    if (config.method !== "get") {
      const csrfToken = getCSRFToken();
      if (csrfToken) {
        config.headers["X-XSRF-TOKEN"] = csrfToken;
      }
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Response Interceptor
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      if (error.response.status === 401) {
        window.location.href = "/login";
      }

      const apiError = {
        message: error.response.data.message || "An error occurred",
        errors: error.response.data.errors || {},
        status: error.response.status,
      };
      return Promise.reject(apiError);
    }

    return Promise.reject(error);
  }
);

// Helper to extract CSRF Token
function getCSRFToken() {
  const cookieValue = document.cookie
    .split("; ")
    .find((row) => row.trim().startsWith("XSRF-TOKEN="))
    ?.split("=")[1];

  return cookieValue ? decodeURIComponent(cookieValue) : null;
}

// Driver Service
const driverService = {
  /**
   * Get paginated drivers
   * @param {number} page
   * @returns {Promise<Object>}
   */
  getAllDrivers: async (page = 1) => {
    try {
      const response = await api.get(`/drivers?page=${page}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching drivers:", error);
      throw error;
    }
  },

  /**
   * Get a single driver by ID
   * @param {number} id
   * @returns {Promise<Object>}
   */
  getDriver: async (id) => {
    try {
      const response = await api.get(`/drivers/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching driver:", error);
      throw error;
    }
  },

  /**
   * Create a driver
   * @param {Object} driverData
   * @returns {Promise<Object>}
   */
  createDriver: async (driverData) => {
    try {
      const response = await api.post("/drivers", driverData);
      return response.data;
    } catch (error) {
      console.error("Error creating driver:", error);
      throw error;
    }
  },

  /**
   * Update a driver
   * @param {number} id
   * @param {Object} driverData
   * @returns {Promise<Object>}
   */
  updateDriver: async (id, driverData) => {
    try {
      const response = await api.put(`/drivers/${id}`, driverData);
      return response.data;
    } catch (error) {
      console.error("Error updating driver:", error);
      throw error;
    }
  },

  /**
   * Delete a driver
   * @param {number} id
   * @returns {Promise<Object>}
   */
  deleteDriver: async (id) => {
    try {
      const response = await api.delete(`/drivers/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error deleting driver:", error);
      throw error;
    }
  },

  /**
   * Search drivers by query
   * @param {string} query
   * @returns {Promise<Object>}
   */
  searchDrivers: async (query) => {
    try {
      const response = await api.get("/drivers/search", {
        params: { query },
      });
      return response.data;
    } catch (error) {
      console.error("Error searching drivers:", error);
      throw error;
    }
  },

  /**
   * Fetch letters for a specific driver by ID
   * @param {number|string} driverId
   * @returns {Promise<Object>}
   */
  getDriverLetters: async (driverId) => {
    try {
      const response = await api.get(`/driver/latter/${driverId}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching driver letters:", error);
      throw error;
    }
  },

  /**
   * Dashboard data for driver
   * @param {number|string} driverId
   * @returns {Promise<Object>}
   */
  dashboard: async (driverId) => {
    try {
      const response = await api.get(`/driver/dashboard/${driverId}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching dashboard data:", error);
      throw error;
    }
  },

  /**
   * Update trip details (from, to, date)
   * @param {number|string} tripId
   * @param {Object} data - { from, to, date }
   * @returns {Promise<Object>}
   */
  update_trip: async (tripId, data) => {
    try {
      const response = await api.put(`/admin/latter/${tripId}`, data);
      return response.data;
    } catch (error) {
      console.error("Error updating trip:", error);
      throw error;
    }
  },

  /**
   * Update passenger info
   * @param {number|string} passengerId
   * @param {Object} data - updated passenger fields
   * @returns {Promise<Object>}
   */
  update_passnager_info: async (passengerId, data) => {
    try {
      const response = await api.put(`/passengers/${passengerId}`, data);
      return response.data;
    } catch (error) {
      console.error("Error updating passenger info:", error);
      throw error;
    }
  },

   update_passenger_info_with_visa: async (formData) => {
    return await api.post("/passengers/update-with-visa", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });
  },

  changePassword: async (currentPassword, newPassword, id) => {
    try {
      const token = localStorage.getItem("token"); // or from context/auth state
      const response = await await api.post(
        "/driver/update-password",
        {
          current_password: currentPassword,
          new_password: newPassword,
          id: id,
        },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      return response.data;
    } catch (error) {
      throw error.response?.data || { message: "Something went wrong." };
    }
  },
};

export default driverService;
