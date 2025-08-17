import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { getHomeSummary, logoutUser } from "../api";
import "../App.css"; // make sure you style .menu and .menu-item in App.css

export default function DashboardPage() {
  const navigate = useNavigate();
  const [summary, setSummary] = useState({
    unread_notifications: 0,
    pending_orders: 0,
    subscriptions_count: 0,
  });
  const [loading, setLoading] = useState(true);

  // Fetch dashboard summary
  useEffect(() => {
    let mounted = true;
    (async () => {
      try {
        const { data } = await getHomeSummary();
        if (mounted) setSummary(data);
      } catch (e) {
        if (e?.response?.status === 401) navigate("/login");
      } finally {
        if (mounted) setLoading(false);
      }
    })();
    return () => (mounted = false);
  }, [navigate]);

  // Logout handler
  const doLogout = async () => {
    const ok = window.confirm("Logout from this device?");
    if (!ok) return;
    try {
      await logoutUser();
    } catch (e) {
      // ignore errors
    } finally {
      localStorage.removeItem("access");
      localStorage.removeItem("refresh");
      navigate("/login", { replace: true });
    }
  };

  return (
    <div className="page-container">
      {/* Top bar */}
      <div style={{ padding: "10px", textAlign: "right" }}>
        <button onClick={() => navigate("/notifications")}>🔔</button>
        <button onClick={doLogout} style={{ marginLeft: "10px", color: "orange" }}>
          Logout
        </button>
      </div>

      {/* Quick contacts */}
      <div style={{ padding: "10px", textAlign: "right", fontSize: "14px" }}>
        📞 <a href="tel:+919032252657">+91 6300437431</a> &nbsp;&nbsp;
        📞 <a href="tel:+919182381145">+91 94944928</a>
      </div>

      {/* Dashboard Menu */}
      <h2 style={{ textAlign: "center" }}>Welcome to Dashboard</h2>

      <div className="menu">
  <div className="menu-item">
    <img src="/icons/product.png" alt="Our Products" width="60" height="60" />
    <p>Our Products</p>
  </div>

  <div className="menu-item">
    <img src="/icons/subscriptions.png" alt="Subscriptions" width="60" height="60" />
    <p>Subscriptions</p>
  </div>

  <div className="menu-item">
    <img src="/icons/orders.png" alt="My Orders" width="60" height="60" />
    <p>My Orders</p>
    <small style={{ color: "gray" }}>
      {summary.pending_orders ? `${summary.pending_orders} pending` : ""}
    </small>
  </div>

  <div className="menu-item">
    <img src="/icons/my_subscriptions.png" alt="My Subscriptions" width="60" height="60" />
    <p>My Subscriptions</p>
    <small style={{ color: "gray" }}>
      {summary.subscriptions_count ? `${summary.subscriptions_count} active` : ""}
    </small>
  </div>

  <div className="menu-item">
    <img src="/icons/sample.png" alt="Book Free Sample" width="60" height="60" />
    <p>Book Free Sample</p>
  </div>
  
  <div className="menu-item">
    <img src="/icons/invite.png" alt="Invite Your Friends" width="60" height="60" />
    <p>Invite Your Friends</p>
  </div>
</div>

    </div>
  );
}
