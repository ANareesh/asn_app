import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
  headers: { "Content-Type": "application/json" },
});

// attach access token if present
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("access");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

export const requestOTP = (phone) => api.post("request-otp/", { phone });
export const verifyOTP = (phone, code) => api.post("verify-otp/", { phone, code });
export const startRegister = (payload) => api.post("register/start/", payload);
export const verifyRegister = (payload) => api.post("register/verify/", payload);
export const resendOTP = (phone) => api.post("register/resend-otp/", { phone });


// ----- dashboard-specific -----
export const getHomeSummary = () => api.get("/user/home/");
export const logoutUser = () =>
  api.post("/auth/logout/", { refresh: localStorage.getItem("refresh") });

export default api;

