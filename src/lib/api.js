import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api";

const api = axios.create({
    baseURL: API_URL,
    headers: {
        "Content-Type": "application/json",
    },
});

// Interceptor to add the token to every request if it exists
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem("token");
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export const authApi = {
    /**
     * Login / Request OTP
     * Handles both new user registration and existing user login.
     * @param {string} email - The user's email address
     * @returns {Promise}
     */
    login: (email) => api.post("/auth/login", { email }),

    /**
     * Verify OTP
     * Provides the OTP received via email to get a JWT token.
     * @param {string} email - The user's email address
     * @param {string} otp - The 6-digit OTP code
     * @returns {Promise}
     */
    verifyOtp: (email, otp) => api.post("/auth/verify-otp", { email, otp }),

    /**
     * Update Profile
     * Allows a logged-in user to update their name, attendance, and guest count.
     * @param {object} data - { name: string, attending: boolean, guests: number }
     * @returns {Promise}
     */
    updateProfile: (data) => api.put("/auth/update-profile", data),

    /**
     * Add Invite (Admin Only)
     * Allows adding a new user/invite to the database using a secret pincode.
     * @param {object} data - { email: string, name: string, pincode: string }
     * @returns {Promise}
     */
    addInvite: (data) => api.post("/auth/add-invite", data),
};

export default api;
