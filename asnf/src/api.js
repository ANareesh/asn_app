import axios from "axios";

const api = axios.create({
  baseURL: "http://127.0.0.1:8000/api/",
  headers: { "Content-Type": "application/json" },
});

export const requestOTP = (phone) => api.post("request-otp/", { phone });
export const verifyOTP = (phone, code) => api.post("verify-otp/", { phone, code });
export const startRegister = (payload) => api.post("register/start/", payload);
export const verifyRegister = (payload) => api.post("register/verify/", payload);
export const resendOTP = (phone) => api.post("register/resend-otp/", { phone });
export default api;

