
import axios from "axios";

const rawApiUrl = (import.meta.env.VITE_API_URL || "http://localhost:5000")
    .trim()
    .replace(/\/+$/, "");

const baseURL = rawApiUrl.endsWith("/api") ? rawApiUrl : `${rawApiUrl}/api`;

const api = axios.create({
    baseURL,
    headers: {
        "Content-Type": "application/json"
    }
});

// Automatically attach JWT token to every API request
api.interceptors.request.use(
    (config) => {
        const token = sessionStorage.getItem("token");

        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }

        return config;
    },
    (error) => Promise.reject(error)
);

export default api;
