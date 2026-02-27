// frontend/components/RouteLayer.jsx
import React from "react";
import { Polyline } from "react-leaflet";

export default function RouteLayer({ nodes, route, color = "blue", weight = 5 }) {
  if (!route || route.length < 2) return null;

  const positions = route.map((nodeId) => {
    const n = nodes.find((n) => n.id === nodeId);
    return [n.lat, n.lng];
  });

  return <Polyline positions={positions} color={color} weight={weight} />;
}