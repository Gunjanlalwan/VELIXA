import axios from "axios";
import { toast } from "react-toastify";
import {BASE_URL} from "../config";

const axiosInstance = axios.create({
  baseURL: `${BASE_URL}`, 
  headers: {
    "Content-Type": "application/json",
  },
});


axiosInstance.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) {
    config.headers.authorization = `Bearer ${token}`;
  }
  return config;
});


axiosInstance.interceptors.response.use(
  (response) => response,
  (error) => {
    const isAuthError =
      error.response && error.response.status === 401;

    if (isAuthError) {
      localStorage.removeItem("token");
      localStorage.removeItem("user");

      if (!window.__toastShown) {
        toast.warning("Session expired. Please login again.", {
          position: "bottom-right",
        });
        window.__toastShown = true;
      }
      if (window.location.pathname !== "/signin") {
        window.location.href = "/signin";
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
