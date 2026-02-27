// import React, { useState, useEffect } from "react";
// import MapView from "./components/MapView";
// import ModeSelector from "./components/ModeSelector";
// import SOSButton from "./components/SOSButton";
// import { getGraph, getRoute } from "./api.js";

// export default function App() {
//   const [nodes, setNodes] = useState([]);
//   const [edges, setEdges] = useState([]);
//   const [route, setRoute] = useState([]);
//   const [mode, setMode] = useState("balanced");
//   const [loading, setLoading] = useState(true);

//   // Fetch graph on load
//   useEffect(() => {
//     async function loadGraph() {
//       try {
//         const res = await getGraph();
//         setNodes(res.data.nodes || []);
//         setEdges(res.data.edges || []);
//       } catch (err) {
//         console.error("Graph fetch failed:", err);
//       } finally {
//         setLoading(false);
//       }
//     }
//     loadGraph();
//   }, []);

//   // Fetch route when mode changes
//   useEffect(() => {
//     if (!nodes?.length) return;
//     async function loadRoute() {
//       try {
//         const res = await getRoute("A", "E", mode);
//         setRoute(res.data.route || []);
//         setEdges(res.data.edges || edges);
//       } catch (err) {
//         console.error("Route fetch failed:", err);
//       }
//     }
//     loadRoute();
//   }, [mode, nodes]);

//   // High Risk Alert
//   useEffect(() => {
//     edges?.forEach(edge => {
//       if (edge.risk > 0.75) {
//         alert(`⚠ High Risk Zone: ${edge.from} → ${edge.to}`);
//       }
//     });
//   }, [edges]);

//   if (loading) return <div>Loading map...</div>;

//   const getCurrentLocation = () =>
//     new Promise((resolve, reject) => {
//       if (!navigator.geolocation) return reject("Geolocation not supported");
//       navigator.geolocation.getCurrentPosition(
//         (pos) =>
//           resolve({ lat: pos.coords.latitude, lng: pos.coords.longitude }),
//         (err) => reject(err.message)
//       );
//     });

//   return (
//     <>
//       <ModeSelector mode={mode} setMode={setMode} />
//       <MapView nodes={nodes} edges={edges} route={route} />
//       <SOSButton  userId="user123" 
//         getCurrentLocation={getCurrentLocation} />
//     </>
//   );
// }

// src/App.jsx
import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import LandingPage from "./components/LandingPage"
import Login from "./components/LoginPage";
import Register from "./components/RegisterForm";
import Dashboard from "./pages/Dashboard";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        {/* Optional: catch all route */}
        <Route path="*" element={<div>Page Not Found</div>} />
      </Routes>
    </Router>
  );
}