import { useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import ChatBot from "./ChatBot";
import { useAuth } from "../AuthContext";
import "../css/Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();
  const isDashboardHome = useLocation().pathname === "/dashboard";
  const { user, logout } = useAuth();
  const [logoutError, setLogoutError] = useState("");
  async function handleLogout() {
    try { await logout(); navigate("/login"); }
    catch { setLogoutError("Could not log out. Please try again."); }
  }

  return (
    <>
      <div className="dashboard-page">
        <div className="dashboard-topbar">
          <h1 className="dashboard-title">{isDashboardHome ? "Dashboard" : "Document Simplifier"}</h1>

          <div className="dashboard-account">
            <span>Hi, {user.name}</span>
            <button className="back-btn" onClick={() => navigate(isDashboardHome ? "/" : "/dashboard")}>{isDashboardHome ? "Back to Home" : "? Dashboard"}</button>
            <button className="back-btn" onClick={handleLogout}>Log out</button>
          </div>
        </div>

        {logoutError && <p role="alert">{logoutError}</p>}
        <div className={isDashboardHome ? "dashboard-content" : "upload-card"}>
          <Outlet />
        </div>
      </div>

      <ChatBot />
    </>
  );
}

export default Dashboard;
