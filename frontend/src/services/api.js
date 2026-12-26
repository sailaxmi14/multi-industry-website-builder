
import axios from "axios";

const api = axios.create({
  baseURL:
    import.meta.env?.VITE_API_BASE_URL ||
    "http://localhost:5000/api",
});

api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token");

    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }

    return config;
  },
  (error) => Promise.reject(error)
);

// Sign the client out when their saved login is no longer accepted.
api.interceptors.response.use(
  (response) => response,
  (error) => {
    const isLogin = error.config?.url === "/auth/login";

    if (
      error.response?.status === 401 &&
      !isLogin &&
      localStorage.getItem("token")
    ) {
      window.dispatchEvent(new Event("auth:expired"));
    }

    return Promise.reject(error);
  }
);

export default api;
