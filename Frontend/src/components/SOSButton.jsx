import React from "react";
import axios from "axios";

export default function SOSButton({ userId, getCurrentLocation }) {
  const handleSOS = async () => {
    try {
      const { lat, lng } = await getCurrentLocation(); // get user's location

      await axios.post("http://localhost:5000/sos", { userId, lat, lng });

      alert("SOS triggered! Emergency services have been notified.");
    } catch (err) {
      console.error("SOS error:", err.response?.data || err.message);
      alert("Failed to send SOS. Check console for details.");
    }
  };

  return (
    <button
      onClick={handleSOS}
      style={{
        position: "fixed",
        bottom: 20,
        right: 20,
        backgroundColor: "red",
        color: "white",
        border: "none",
        padding: "12px 18px",
        borderRadius: 8,
        fontSize: 16,
        cursor: "pointer",
        zIndex: 1000,
      }}
    >
      SOS
    </button>
  );
}