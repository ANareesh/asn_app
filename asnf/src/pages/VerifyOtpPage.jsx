import React, { useEffect, useState } from "react";
import { resendOTP, verifyRegister } from "../api";
import { useNavigate } from "react-router-dom";
import Banner from "../components/Banner";

const VALIDITY = 60; // seconds

export default function VerifyOtpPage() {
  const navigate = useNavigate();
  const phone = sessionStorage.getItem("reg_phone");
  const [code, setCode] = useState("");
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(false);
  const [count, setCount] = useState(VALIDITY);
  const [showSuccess, setShowSuccess] = useState(false);

  useEffect(() => {
    if (!phone) navigate("/register", { replace: true });
  }, [phone, navigate]);

  useEffect(() => {
    const t = setInterval(() => setCount((c) => (c > 0 ? c - 1 : 0)), 1000);
    return () => clearInterval(t);
  }, []);

  const onVerify = async (e) => {
    e.preventDefault();
    setMsg("");
    if (!code) return setMsg("Enter the OTP.");
    try {
      setLoading(true);
      const { data } = await verifyRegister({ phone, code });
      localStorage.setItem("access", data.access);
      localStorage.setItem("refresh", data.refresh);
      setShowSuccess(true);
      // Redirect after closing the dialog
    } catch (err) {
      setMsg(err?.response?.data?.detail || "Invalid/expired OTP.");
    } finally {
      setLoading(false);
    }
  };

  const onResend = async () => {
    try {
      await resendOTP(phone);
      setCount(VALIDITY);
      setMsg("OTP resent.");
    } catch (err) {
      setMsg(err?.response?.data?.detail || "Failed to resend OTP.");
    }
  };

  const closeAndGoLogin = () => {
    setShowSuccess(false);
    sessionStorage.removeItem("reg_phone");
    navigate("/login", { replace: true });
  };

  return (
    <div className="min-h-screen bg-white p-4 flex items-start justify-center">
      <div className="w-full max-w-md">
        <Banner />
        <div className="rounded-2xl shadow-xl border">
          <div className="bg-indigo-900 text-white text-center py-2 rounded-t-2xl font-semibold">
            Otp Is Sent To Your Mobile
          </div>
          <form onSubmit={onVerify} className="p-4 space-y-4">
            <p className="text-sm">
              <span className="font-medium">OTP*</span>{" "}
              <span className="text-red-600">Valid Up To {count}s Only</span>
            </p>

            <div className="flex gap-2">
              <input
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
                placeholder="Enter The OTP"
                inputMode="numeric"
                className="flex-1 rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
              <button type="button" onClick={onResend} className="px-4 rounded-xl bg-indigo-900 text-white">
                Resend OTP
              </button>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-xl transition disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Verify Otp"}
            </button>

            {msg && <p className="text-sm text-gray-700">{msg}</p>}
          </form>
        </div>

        {/* Success dialog like your screenshot */}
        {showSuccess && (
          <div className="fixed inset-0 bg-black/30 flex items-center justify-center">
            <div className="bg-white rounded-2xl shadow-xl p-6 w-80 text-center">
              <p className="mb-4">Sucessfully registered. Page will redirect to Login page</p>
              <button onClick={closeAndGoLogin} className="px-6 py-2 rounded-xl bg-indigo-900 text-white">OK</button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
