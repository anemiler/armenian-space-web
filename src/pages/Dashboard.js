import React, { useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Dashboard() {
  const { user, logout } = useContext(AuthContext);
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div style={{ padding: "2rem", textAlign: "center" }}>
      <h1>Welcome, {user?.name || user?.email}!</h1>
      <p>This is your dashboard. You can manage your account here.</p>
      <button
        onClick={handleLogout}
        style={{
          padding: "0.75rem 1.5rem",
          marginTop: "1rem",
          borderRadius: "6px",
          cursor: "pointer",
          backgroundColor: "#7c3aed",
          color: "white",
          border: "none",
        }}
      >
        Logout
      </button>
    </div>
  );
}
