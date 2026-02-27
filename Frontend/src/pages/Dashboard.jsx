// src/pages/Dashboard.jsx
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import MapView from "../components/MapView";
import SOSButton from "../components/SOSButton";
import ModeSelector from "../components/ModeSelector";
import LogoutButton from "../components/LogoutButton";
import { applyZoneRisk } from "../utils/zoneRisk";
import { getGraph, getRoute } from "../api.js";

export default function Dashboard() {
  const navigate = useNavigate();
  const [nodes, setNodes] = useState([]);
  const [edges, setEdges] = useState([]);
  const [route, setRoute] = useState([]);
  const [mode, setMode] = useState("fastest");
  const [loading, setLoading] = useState(true);

  // Protect page: redirect to login if not logged in
  useEffect(() => {
    const token = localStorage.getItem("token");
    if (!token) navigate("/login");
  }, [navigate]);

  // Load graph from backend
  useEffect(() => {
    async function loadGraph() {
      try {
        // const res = await getGraph();
        // setNodes(res.data.nodes || []);
        // setEdges(res.data.edges || []);
        const res = await getRoute("A", "E", mode);

        const zoneAdjustedEdges = applyZoneRisk(res.data.edges || [], nodes);

        setEdges(zoneAdjustedEdges);
        setRoute(res.data.route || []);
      } catch (err) {
        console.error("Graph fetch failed:", err);
      } finally {
        setLoading(false);
      }
    }
    loadGraph();
  }, []);

  // Load route when mode changes
  useEffect(() => {
    if (!nodes?.length) return;
    async function loadRoute() {
      try {
        const res = await getRoute("A", "E", mode);
        setRoute(res.data.route || []);
        setEdges(res.data.edges || edges);
      } catch (err) {
        console.error("Route fetch failed:", err);
      }
    }
    loadRoute();
  }, [mode, nodes]);

  // High risk alert
  useEffect(() => {
    edges?.forEach(edge => {
      if (edge.risk > 0.75) {
        alert(`⚠ High Risk Zone: ${edge.from} → ${edge.to}`);
      }
    });
  }, [edges]);

  if (loading) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          fontFamily: "'Poppins', sans-serif",
          fontSize: 20,
          color: "#00c6ff",
          background: "#0d1117",
        }}
      >
        Loading dashboard...
      </div>
    );
  }

  const getCurrentLocation = () => {
  return new Promise((resolve, reject) => {
    if (!navigator.geolocation) {
      reject("Geolocation not supported");
    }

    navigator.geolocation.getCurrentPosition(
      (position) => {
        resolve({
          lat: position.coords.latitude,
          lng: position.coords.longitude
        });
      },
      (error) => {
        reject(error);
      }
    );
  });
};

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        flexDirection: "column",
        background: "#0d1117",
        fontFamily: "'Poppins', sans-serif",
        color: "#fff",
      }}
    >
      {/* Top bar with logout */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          padding: "10px 20px",
          background: "rgba(0,0,0,0.7)",
          boxShadow: "0 4px 10px rgba(0,0,0,0.5)",
          zIndex: 10,
        }}
      >
        <h2 style={{ fontSize: 24, margin: 0 }}>SafeRoute Dashboard</h2>
        <LogoutButton />
      </div>

      {/* Mode selector */}
      <div style={{ padding: "10px 20px", background: "rgba(0,0,0,0.5)" }}>
        <ModeSelector mode={mode} setMode={setMode} />
      </div>

      {/* Map container */}
      <div style={{ flex: 1, position: "relative" }}>
        <MapView nodes={nodes} edges={edges} route={route} mode={mode} />
        {/* SOS Button */}
        <div style={{ position: "absolute", bottom: 20, right: 20 }}>
          <SOSButton userId="user123" getCurrentLocation= {getCurrentLocation} />
        </div>
      </div>
    </div>
  );
}