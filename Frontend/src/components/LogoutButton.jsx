// frontend/components/LogoutButton.jsx
import React from "react";
import { useNavigate } from "react-router-dom";

export default function LogoutButton() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token"); // remove JWT
    navigate("/login"); // redirect to login
  };

  return (
    <button
      onClick={handleLogout}
      style={{
        position: "absolute",
        top: 10,
        right: 10,
        padding: "6px 12px",
        backgroundColor: "#f44336",
        color: "white",
        border: "none",
        borderRadius: 4,
        cursor: "pointer",
        zIndex: 1000,
      }}
    >
      Logout
    </button>
  );
}