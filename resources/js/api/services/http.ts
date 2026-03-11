import axios from "axios";
import { AUTH_TOKEN_KEY } from "@/constants/auth";

const http = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 5000,
});

http.interceptors.request.use((config) => {
  const token = typeof window !== "undefined" ? localStorage.getItem(AUTH_TOKEN_KEY) : null;
  config.headers.Authorization = token ? `Bearer ${token}` : "";
  return config;
});

http.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401 && typeof window !== "undefined") {
      localStorage.removeItem(AUTH_TOKEN_KEY);
      window.location.href = "/signin";
    }
    return Promise.reject(error);
  }
);

export default http;

