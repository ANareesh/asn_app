import React, { useState } from "react";
import { startRegister } from "../api";
import { useNavigate, Link } from "react-router-dom";
import Banner from "../components/Banner";

export default function RegisterPage() {
  const [form, setForm] = useState({ phone: "", name: "", address: "", referred_by: "" });
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");
  const navigate = useNavigate();

  const onChange = (e) => {
    const { name, value } = e.target;
    let v = value;
    if (name === "phone" || name === "referred_by") v = value.replace(/\D/g, "").slice(0, 10);
    setForm((f) => ({ ...f, [name]: v }));
  };

  const validPhone = (p) => /^[6-9]\d{9}$/.test(p);

  const onSubmit = async (e) => {
  e.preventDefault();
  setMsg("");

  if (!validPhone(form.phone)) return setMsg("Enter a valid 10-digit mobile number.");
  if (!form.name.trim()) return setMsg("Name is required.");
  if (!form.address.trim()) return setMsg("Address is required.");

  try {
    setLoading(true);
    const response = await startRegister(form);
    console.log("✅ Registration started:", response.data);

    // Save phone number for Verify OTP page
    sessionStorage.setItem("reg_phone", form.phone);

    setMsg("OTP sent to your mobile.");
    navigate("/verify-otp", { replace: true });
  } catch (err) {
    setMsg(err.response?.data?.detail || err.response?.data?.error || "Failed to start registration.");
  } finally {
    setLoading(false);
  }
};

  return (
    <div className="min-h-screen bg-white p-4 flex items-start justify-center">
      <div className="w-full max-w-md">
        <Banner />
        <div className="rounded-2xl shadow-xl border">
          <div className="bg-indigo-900 text-white text-center py-2 rounded-t-2xl font-semibold">
            Contact Info
          </div>

          <form onSubmit={onSubmit} className="p-4 space-y-4">
            <label className="block">
              <span className="text-gray-700">Mobile No<span className="text-red-500">*</span></span>
              <input
                name="phone"
                value={form.phone}
                onChange={onChange}
                placeholder="Enter Your Mobile No"
                inputMode="numeric"
                className="mt-2 w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </label>

            <label className="block">
              <span className="text-gray-700">Name<span className="text-red-500">*</span></span>
              <input
                name="name"
                value={form.name}
                onChange={onChange}
                placeholder="Enter Your Name"
                className="mt-2 w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </label>

            <label className="block">
              <span className="text-gray-700">Address<span className="text-red-500">*</span></span>
              <input
                name="address"
                value={form.address}
                onChange={onChange}
                placeholder="Enter Your Address"
                className="mt-2 w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </label>

            <label className="block">
              <span className="text-gray-700">Referred By</span>
              <input
                name="referred_by"
                value={form.referred_by}
                onChange={onChange}
                placeholder="Enter Referral Mobile No"
                inputMode="numeric"
                className="mt-2 w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              />
            </label>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 rounded-xl transition disabled:opacity-50"
            >
              {loading ? "Submitting..." : "Submit"}
            </button>
            <p className="text-sm">already have an account? <Link to="/login" className="text-indigo-700 font-semibold">Login</Link></p>
            {msg && <p className="text-sm text-gray-700">{msg}</p>}
          </form>
        </div>
      </div>
    </div>
  );
}




