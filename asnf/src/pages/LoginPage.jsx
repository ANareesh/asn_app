// import React, { useState } from "react";
// import { requestOTP, verifyOTP } from "./api";

// export default function LoginPage() {
//   const [phone, setPhone] = useState("");
//   const [otpStage, setOtpStage] = useState(false);
//   const [code, setCode] = useState("");
//   const [loading, setLoading] = useState(false);
//   const [msg, setMsg] = useState("");

//   const validatePhone = (v) => /^[6-9]\d{9}$/.test(v);

//   const handleRequest = async (e) => {
//     e.preventDefault();
//     setMsg("");
//     if (!validatePhone(phone)) {
//       setMsg("Please enter a valid 10-digit mobile number.");
//       return;
//     }
//     try {
//       setLoading(true);
//       await requestOTP(phone);
//       setOtpStage(true);
//       setMsg("OTP sent. Check server logs (dev).");
//     } catch (err) {
//       setMsg(err?.response?.data?.detail || "Failed to send OTP.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const handleVerify = async (e) => {
//     e.preventDefault();
//     setMsg("");
//     if (!code || code.length < 4) {
//       setMsg("Enter the OTP you received.");
//       return;
//     }
//     try {
//       setLoading(true);
//       const { data } = await verifyOTP(phone, code);
//       localStorage.setItem("access", data.access);
//       localStorage.setItem("refresh", data.refresh);
//       setMsg("Logged in successfully!");
//     } catch (err) {
//       setMsg(err?.response?.data?.detail || "Invalid/expired OTP.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <div className="min-h-screen bg-white flex items-center justify-center p-4">
//       <div className="w-full max-w-sm rounded-2xl shadow-xl p-8 border">
//         <div className="w-16 h-16 rounded-full bg-indigo-900 text-white mx-auto flex items-center justify-center text-3xl">
//           <span>👤</span>
//         </div>
//         <h1 className="text-center text-xl font-semibold mt-3 tracking-wide">Login</h1>

//         {!otpStage ? (
//           <form onSubmit={handleRequest} className="mt-6 space-y-4">
//             <label className="block">
//               <span className="text-gray-700">Mobile No<span className="text-red-500">*</span></span>
//               <input
//                 type="tel"
//                 inputMode="numeric"
//                 pattern="[0-9]*"
//                 placeholder="Enter Your Mobile No"
//                 className="mt-2 w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
//                 value={phone}
//                 onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
//               />
//             </label>
//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 rounded-xl transition disabled:opacity-50"
//             >
//               {loading ? "Sending..." : "Login"}
//             </button>
//           </form>
//         ) : (
//           <form onSubmit={handleVerify} className="mt-6 space-y-4">
//             <p className="text-sm text-gray-600">We sent an OTP to <b>{phone}</b></p>
//             <label className="block">
//               <span className="text-gray-700">Enter OTP</span>
//               <input
//                 type="text"
//                 inputMode="numeric"
//                 className="mt-2 w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 tracking-widest text-center"
//                 placeholder="••••••"
//                 value={code}
//                 onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
//               />
//             </label>
//             <button
//               type="submit"
//               disabled={loading}
//               className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 rounded-xl transition disabled:opacity-50"
//             >
//               {loading ? "Verifying..." : "Verify & Continue"}
//             </button>
//             <button
//               type="button"
//               onClick={handleRequest}
//               className="w-full text-sm underline mt-1"
//             >
//               Resend OTP
//             </button>
//           </form>
//         )}

//         <p className="text-sm mt-4">
//           don’t have an account?{" "}
//           <a href="/register" className="font-semibold text-indigo-700">Register</a>
//         </p>

//         {msg && <div className="mt-4 text-sm text-center text-gray-700">{msg}</div>}
//       </div>
//     </div>
//   );
// }


import React, { useState } from "react";
import { requestOTP, verifyOTP } from "../api";

export default function LoginPage() {
  const [phone, setPhone] = useState("");
  const [otpStage, setOtpStage] = useState(false);
  const [code, setCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  const validatePhone = (v) => /^[6-9]\d{9}$/.test(v);

  const handleRequest = async (e) => {
    e.preventDefault();
    setMsg("");
    if (!validatePhone(phone)) {
      setMsg("Please enter a valid 10-digit mobile number.");
      return;
    }
    try {
      setLoading(true);
      await requestOTP(phone);
      setOtpStage(true);
      setMsg("OTP sent. Check server logs (dev).");
    } catch (err) {
      setMsg(err?.response?.data?.detail || "Failed to send OTP.");
    } finally {
      setLoading(false);
    }
  };

  const handleVerify = async (e) => {
    e.preventDefault();
    setMsg("");
    if (!code || code.length < 4) {
      setMsg("Enter the OTP you received.");
      return;
    }
    try {
      setLoading(true);
      const { data } = await verifyOTP(phone, code);
      localStorage.setItem("access", data.access);
      localStorage.setItem("refresh", data.refresh);
      setMsg("Logged in successfully!");
    } catch (err) {
      setMsg(err?.response?.data?.detail || "Invalid/expired OTP.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-white flex items-center justify-center p-4">
      <div className="w-full max-w-sm rounded-2xl shadow-xl p-8 border">
        <div className="w-16 h-16 rounded-full bg-indigo-900 text-white mx-auto flex items-center justify-center text-3xl">
          <span>👤</span>
        </div>
        <h1 className="text-center text-xl font-semibold mt-3 tracking-wide">Login</h1>

        {!otpStage ? (
          <form onSubmit={handleRequest} className="mt-6 space-y-4">
            <label className="block">
              <span className="text-gray-700">Mobile No<span className="text-red-500">*</span></span>
              <input
                type="tel"
                inputMode="numeric"
                pattern="[0-9]*"
                placeholder="Enter Your Mobile No"
                className="mt-2 w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
              />
            </label>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 rounded-xl transition disabled:opacity-50"
            >
              {loading ? "Sending..." : "Login"}
            </button>
          </form>
        ) : (
          <form onSubmit={handleVerify} className="mt-6 space-y-4">
            <p className="text-sm text-gray-600">We sent an OTP to <b>{phone}</b></p>
            <label className="block">
              <span className="text-gray-700">Enter OTP</span>
              <input
                type="text"
                inputMode="numeric"
                className="mt-2 w-full rounded-xl border px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500 tracking-widest text-center"
                placeholder="••••••"
                value={code}
                onChange={(e) => setCode(e.target.value.replace(/\D/g, "").slice(0, 6))}
              />
            </label>
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-orange-500 hover:bg-orange-600 text-white font-medium py-3 rounded-xl transition disabled:opacity-50"
            >
              {loading ? "Verifying..." : "Verify & Continue"}
            </button>
            <button
              type="button"
              onClick={handleRequest}
              className="w-full text-sm underline mt-1"
            >
              Resend OTP
            </button>
          </form>
        )}

        <p className="text-sm mt-4">
          don’t have an account?{" "}
          <a href="/register" className="font-semibold text-indigo-700">Register</a>
        </p>

        {msg && <div className="mt-4 text-sm text-center text-gray-700">{msg}</div>}
      </div>
    </div>
  );
}
