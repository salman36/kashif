import axios from "axios";

const API_BASE_URL = process.env.REACT_APP_API_BASE_URL;

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("authToken");
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    // Get CSRF token from cookies for non-GET requests
    if (config.method !== "get") {
      const csrfToken = getCSRFToken();
      if (csrfToken) {
        config.headers["X-XSRF-TOKEN"] = csrfToken;
      }
    }

    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Handle specific status codes
      if (error.response.status === 401) {
        // Redirect to login if unauthorized
        window.location.href = "/login";
      }

      // Convert error response to consistent format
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

// Helper function to get CSRF token
function getCSRFToken() {
  const cookieValue = document.cookie
    .split("; ")
    .find((row) => row.trim().startsWith("XSRF-TOKEN="))
    ?.split("=")[1];

  return cookieValue ? decodeURIComponent(cookieValue) : null;
}

const companyService = {
  /**
   * Get all companies
   * @returns {Promise<Array>} List of companies
   */
  getAllCompanies: async () => {
    try {
      const response = await api.get("/companies");
      return response.data;
    } catch (error) {
      console.error("Error fetching companies:", error);
      throw error;
    }
  },

  /**
   * Create a new company
   * @param {FormData} formData - Company data including files
   * @returns {Promise<Object>} Created company data
   */
  createCompany: async (formData) => {
    try {
      // For file uploads, remove Content-Type to let browser set it
      const config = {
        headers: {
          "Content-Type": undefined, // Let browser set with boundary
        },
      };

      const response = await api.post("/companies", formData, config);
      return response.data;
    } catch (error) {
      console.error("Error creating company:", error);
      throw error;
    }
  },

  /**
   * Update a company
   * @param {number} id - Company ID
   * @param {FormData} formData - Updated company data
   * @returns {Promise<Object>} Updated company data
   */
  updateCompany: async (id, formData) => {
    try {
      // Use PUT method instead of POST for updates
      const config = {
        headers: {
          "Content-Type": undefined, // Let browser set with boundary
        },
      };

      const response = await api.post(`/companies/${id}`, formData, config);
      return response.data;
    } catch (error) {
      console.error("Error updating company:", error);
      throw error;
    }
  },

  /**
   * Delete a company
   * @param {number} id - Company ID
   * @returns {Promise<Object>} Deletion confirmation
   */
  deleteCompany: async (id) => {
    try {
      const response = await api.delete(`/companies/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error deleting company:", error);
      throw error;
    }
  },

  /**
   * Get a single company by ID
   * @param {number} id - Company ID
   * @returns {Promise<Object>} Company data
   */
  getCompany: async (id) => {
    try {
      const response = await api.get(`/companies/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching company:", error);
      throw error;
    }
  },

  /** Get All Cites */

  getAllCites: async () => {
    try {
      const response = await api.get(`/admin/cites`);
      return response.data;
    } catch (error) {
      console.error("Error fetching Cites:", error);
      throw error;
    }
  },
  /**
   * Create a new City
   * @param {FormData} formData - City data including files
   * @returns {Promise<Object>} Created City data
   */
  createCity: async (formData) => {
    try {
      // For file uploads, remove Content-Type to let browser set it
      const config = {
        headers: {
          "Content-Type": undefined, // Let browser set with boundary
        },
      };

      const response = await api.post("/admin/cites", formData, config);
      return response.data;
    } catch (error) {
      console.error("Error creating city:", error);
      throw error;
    }
  },

  /**
   * Update a City
   * @param {number} id - City ID
   * @param {FormData} formData - Updated City data
   * @returns {Promise<Object>} Updated City data
   */
  updateCity: async (id, formData) => {
    try {
      // Use PUT method instead of POST for updates
      const config = {
        headers: {
          "Content-Type": undefined, // Let browser set with boundary
        },
      };

      const response = await api.post(`/admin/cites/${id}`, formData, config);
      return response.data;
    } catch (error) {
      console.error("Error updating City:", error);
      throw error;
    }
  },

  /**
   * Delete a City
   * @param {number} id - City ID
   * @returns {Promise<Object>} Deletion confirmation
   */
  deleteCity: async (id) => {
    try {
      const response = await api.delete(`admin/cites/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error deleting Cites:", error);
      throw error;
    }
  },

  getAllDriverLetters: async (driverId) => {
    try {
      const response = await api.get(`/admin/latters/${driverId}`);
      return response.data;
    } catch (error) {
      console.error("Error fetching driver letters:", error);
      throw error;
    }
  },
  dashboard: async () => {
    try {
      const response = await api.get(`/admin/dashboard`);
      return response.data;
    } catch (error) {
      console.error("Error fetching Dashboard:", error);
      throw error;
    }
  },

  /**
   * Delete a company
   * @param {number} id - Company ID
   * @returns {Promise<Object>} Deletion confirmation
   */
  deleteDriverLetter: async (id) => {
    try {
      const response = await api.delete(`/admin/delete_trip/${id}`);
      return response.data;
    } catch (error) {
      console.error("Error deleting Trip:", error);
      throw error;
    }
  },

  // Update Admin Profile
  updateAdminProfile: async ({ id, name, email }) => {
    try {
      const response = await api.post("/admin/update-profile", {
        id,
        name,
        email,
      });

      return response.data; // Return the response for use in component
    } catch (error) {
      console.error("API Error - updateAdminProfile:", error);
      throw error;
    }
  },

  // src/services/changePasswordService.js
  changePassword: async (currentPassword, newPassword, id) => {
    try {
      const token = localStorage.getItem("token"); // or from context/auth state
      const response = await await api.post(
        "/admin/update-password",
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

export default companyService;
