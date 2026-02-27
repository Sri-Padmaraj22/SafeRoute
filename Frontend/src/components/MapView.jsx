// import React, { useState, useEffect } from "react";
// import { MapContainer, TileLayer, Marker, Tooltip, Polyline } from "react-leaflet";
// import L from "leaflet";
// import allNodes from "/src/data/nodes.json";
// import axios from "axios";
// import "leaflet/dist/leaflet.css";

// // Fix default icon issue in Leaflet + Vite
// delete L.Icon.Default.prototype._getIconUrl;
// L.Icon.Default.mergeOptions({
//   iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
//   iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
//   shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
// });

// export default function MapView() {
//   const [origin, setOrigin] = useState(null);
//   const [destination, setDestination] = useState(null);
//   const [fastestRoute, setFastestRoute] = useState([]);
//   const [safestRoute, setSafestRoute] = useState([]);
//   const [selectedMode, setSelectedMode] = useState("fastest"); // default

//   // Fetch both routes from backend
//   const fetchRoutes = async () => {
//     if (!origin || !destination) return;

//     const fetchRoute = async (mode) => {
//       try {
//         const res = await axios.get(
//           `http://localhost:5000/route?from=${origin}&to=${destination}&mode=${mode}`
//         );
//         return res.data.route || [];
//       } catch (err) {
//         console.error(`Error fetching ${mode} route:`, err);
//         return [];
//       }
//     };

//     const [fastest, safest] = await Promise.all([
//       fetchRoute("fastest"),
//       fetchRoute("safest"),
//     ]);

//     const mapNodeIdsToLatLng = (route) =>
//       route
//         .map((id) => allNodes.find((n) => n.id === id))
//         .filter(Boolean)
//         .map((n) => [n.lat, n.lng]);

//     setFastestRoute(mapNodeIdsToLatLng(fastest));
//     setSafestRoute(mapNodeIdsToLatLng(safest));
//   };

//   useEffect(() => {
//     fetchRoutes();
//   }, [origin, destination]);

//   // Center map based on nodes
//   const latitudes = allNodes.map((n) => n.lat);
//   const longitudes = allNodes.map((n) => n.lng);
//   const centerLat = (Math.min(...latitudes) + Math.max(...latitudes)) / 2;
//   const centerLng = (Math.min(...longitudes) + Math.max(...longitudes)) / 2;

//   // Determine which route to show
//   const routeToShow = selectedMode === "fastest" ? fastestRoute : safestRoute;
//   const routeColor = selectedMode === "fastest" ? "blue" : "green";

//   return (
//     <div style={{ height: "100vh", width: "100vw", position: "relative" }}>
//       <MapContainer center={[centerLat, centerLng]} zoom={14} style={{ height: "100%", width: "100%" }}>
//         {/* Reliable tiles */}
//         <TileLayer
//           url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
//           attribution='&copy; OpenStreetMap &copy; CARTO'
//           subdomains="abcd"
//           maxZoom={19}
//         />

//         {/* Node markers */}
//         {allNodes.map((node) => (
//           <Marker
//             key={node.id}
//             position={[node.lat, node.lng]}
//             eventHandlers={{
//               click: () => {
//                 if (!origin) setOrigin(node.id);
//                 else if (!destination && node.id !== origin) setDestination(node.id);
//                 else {
//                   setOrigin(node.id);
//                   setDestination(null);
//                   setFastestRoute([]);
//                   setSafestRoute([]);
//                 }
//               },
//             }}
//           >
//             <Tooltip>
//               <div>
//                 <strong>{node.name}</strong> ({node.id})
//                 {node.id === origin && <div>Origin</div>}
//                 {node.id === destination && <div>Destination</div>}
//               </div>
//             </Tooltip>
//           </Marker>
//         ))}

//         {/* Show only selected route */}
//         {routeToShow.length > 1 && <Polyline positions={routeToShow} color={routeColor} weight={4} />}
//       </MapContainer>

//       {/* Info & Mode Buttons */}
//       <div
//         style={{
//           position: "absolute",
//           top: 10,
//           left: 10,
//           background: "rgba(255,255,255,0.85)",
//           padding: "8px 12px",
//           borderRadius: 6,
//           fontSize: 14,
//           zIndex: 1000,
//         }}
//       >
//         <div style={{ marginBottom: 6 }}>
//           Origin: {origin || "None"} | Destination: {destination || "None"}
//         </div>
//         <div style={{ marginBottom: 6 }}>
//           <button
//             onClick={() => setSelectedMode("fastest")}
//             style={{
//               background: selectedMode === "fastest" ? "blue" : "#eee",
//               color: selectedMode === "fastest" ? "white" : "black",
//               border: "none",
//               padding: "4px 8px",
//               marginRight: 6,
//               borderRadius: 4,
//               cursor: "pointer",
//             }}
//           >
//             Fastest
//           </button>
//           <button
//             onClick={() => setSelectedMode("safest")}
//             style={{
//               background: selectedMode === "safest" ? "green" : "#eee",
//               color: selectedMode === "safest" ? "white" : "black",
//               border: "none",
//               padding: "4px 8px",
//               borderRadius: 4,
//               cursor: "pointer",
//             }}
//           >
//             Safest
//           </button>
//         </div>
//         <div>
//           <span style={{ color: "blue" }}>Blue → Fastest</span> |{" "}
//           <span style={{ color: "green" }}>Green → Safest</span>
//         </div>
//       </div>
//     </div>
//   );
// }

// src/components/MapView.jsx
import React, { useState, useEffect } from "react";
import { MapContainer, TileLayer, Marker, Tooltip, Polyline } from "react-leaflet";
import L from "leaflet";
import allNodes from "/src/data/nodes.json";
import axios from "axios";
import "leaflet/dist/leaflet.css";
import riskZones from "../data/riskZones.json";

// Fix Leaflet icons for Vite
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

export default function MapView() {
  const [origin, setOrigin] = useState(null);
  const [destination, setDestination] = useState(null);
  const [fastestRoute, setFastestRoute] = useState([]);
  const [safestRoute, setSafestRoute] = useState([]);
  const [selectedMode, setSelectedMode] = useState("fastest"); // default mode

  // Fetch both routes whenever origin, destination, or selectedMode changes
  useEffect(() => {
    if (!origin || !destination) return;

    const fetchRoute = async (mode) => {
      try {
        const res = await axios.get(
          `http://localhost:5000/route?from=${origin}&to=${destination}&mode=${mode}`
        );
        return res.data.route || [];
      } catch (err) {
        console.error(`Error fetching ${mode} route:`, err);
        return [];
      }
    };

    const loadRoutes = async () => {
      const [fastest, safest] = await Promise.all([
        fetchRoute("fastest"),
        fetchRoute("safest"),
      ]);

      const mapNodeIdsToLatLng = (route) =>
        route
          .map((id) => allNodes.find((n) => n.id === id))
          .filter(Boolean)
          .map((n) => [n.lat, n.lng]);

      setFastestRoute(mapNodeIdsToLatLng(fastest));
      setSafestRoute(mapNodeIdsToLatLng(safest));
    };

    loadRoutes();
  }, [origin, destination, selectedMode]); // ✅ selectedMode added

  // Map center calculation
  const latitudes = allNodes.map((n) => n.lat);
  const longitudes = allNodes.map((n) => n.lng);
  const centerLat = (Math.min(...latitudes) + Math.max(...latitudes)) / 2;
  const centerLng = (Math.min(...longitudes) + Math.max(...longitudes)) / 2;

  // Decide which route to show
  const routeToShow = selectedMode === "fastest" ? fastestRoute : safestRoute;
  const routeColor = selectedMode === "fastest" ? "blue" : "green";

  return (
    <div style={{ height: "100vh", width: "100vw", position: "relative" }}>
      <MapContainer center={[centerLat, centerLng]} zoom={14} style={{ height: "100%", width: "100%" }}>
        {/* Reliable Carto tiles */}
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          attribution='&copy; OpenStreetMap &copy; CARTO'
          subdomains="abcd"
          maxZoom={19}
        />

        {/* Node markers */}
        {allNodes.map((node) => (
          <Marker
            key={node.id}
            position={[node.lat, node.lng]}
            eventHandlers={{
              click: () => {
                if (!origin) setOrigin(node.id);
                else if (!destination && node.id !== origin) setDestination(node.id);
                else {
                  setOrigin(node.id);
                  setDestination(null);
                  setFastestRoute([]);
                  setSafestRoute([]);
                }
              },
            }}
          >
            <Tooltip>
              <div>
                <strong>{node.name}</strong> ({node.id})
                {node.id === origin && <div>Origin</div>}
                {node.id === destination && <div>Destination</div>}
              </div>
            </Tooltip>
          </Marker>
        ))}
        {/* Draw only the selected route */}
        {routeToShow.length > 1 && (
          <Polyline
            key={selectedMode} // ✅ Add key to force re-render on mode change
            positions={routeToShow}
            color={routeColor}
            weight={4}
          />
        )}
      </MapContainer>

      {/* Top buttons & info */}
      <div
        style={{
          position: "absolute",
          top: 10,
          left: 10,
          background: "rgba(255,255,255,0.85)",
          padding: "8px 12px",
          borderRadius: 6,
          fontSize: 14,
          zIndex: 1000,
        }}
      >
        <div style={{ marginBottom: 6 }}>
          Origin: {origin || "None"} | Destination: {destination || "None"}
        </div>
        <div style={{ marginBottom: 6 }}>
          <button
            onClick={() => setSelectedMode("fastest")}
            style={{
              background: selectedMode === "fastest" ? "blue" : "#eee",
              color: selectedMode === "fastest" ? "white" : "black",
              border: "none",
              padding: "4px 8px",
              marginRight: 6,
              borderRadius: 4,
              cursor: "pointer",
            }}
          >
            Fastest
          </button>
          <button
            onClick={() => setSelectedMode("safest")}
            style={{
              background: selectedMode === "safest" ? "green" : "#eee",
              color: selectedMode === "safest" ? "white" : "black",
              border: "none",
              padding: "4px 8px",
              borderRadius: 4,
              cursor: "pointer",
            }}
          >
            Safest
          </button>
        </div>
        <div>
          <span style={{ color: "blue" }}>Blue → Fastest</span> |{" "}
          <span style={{ color: "green" }}>Green → Safest</span>
        </div>
      </div>
    </div>
  );
}