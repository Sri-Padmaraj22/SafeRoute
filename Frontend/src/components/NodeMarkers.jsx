// frontend/components/NodeMarkers.jsx
import React from "react";

export default function NodeMarkers({
  nodes,
  origin,
  destination,
  setOrigin,
  setDestination,
  toImageCoords,
}) {
  const handleClick = (nodeId) => {
    if (!origin) setOrigin(nodeId);
    else if (!destination) setDestination(nodeId);
    else {
      // reset if both already selected
      setOrigin(nodeId);
      setDestination(null);
    }
  };

  return (
    <>
      {nodes.map((node) => {
        const [x, y] = toImageCoords([node.lat, node.lng]);
        const isOrigin = origin === node.id;
        const isDestination = destination === node.id;

        return (
          <div
            key={node.id}
            onClick={() => handleClick(node.id)}
            style={{
              position: "absolute",
              left: x - 8, // center marker
              top: y - 8,
              width: 16,
              height: 16,
              borderRadius: "50%",
              backgroundColor: isOrigin ? "deepskyblue" : isDestination ? "limegreen" : "white",
              border: "2px solid black",
              cursor: "pointer",
              zIndex: 10,
            }}
            title={`Node ${node.id}`}
          />
        );
      })}
    </>
  );
}