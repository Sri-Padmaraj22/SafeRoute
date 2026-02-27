import riskZones from "../data/riskZones.json"

// check if edge midpoint lies inside zone
function edgeInZone(edge, nodes, zone) {
  const fromNode = nodes.find(n => n.id === edge.from);
  const toNode = nodes.find(n => n.id === edge.to);

  if (!fromNode || !toNode) return false;

  const midX = (fromNode.x + toNode.x) / 2;
  const midY = (fromNode.y + toNode.y) / 2;

  const dx = midX - zone.center.x;
  const dy = midY - zone.center.y;

  return Math.sqrt(dx * dx + dy * dy) <= zone.radius;
}

export function applyZoneRisk(edges, nodes) {
  return edges.map(edge => {
    let extraRisk = 0;

    riskZones.forEach(zone => {
      if (edgeInZone(edge, nodes, zone)) {
        extraRisk += zone.intensity;
      }
    });

    return {
      ...edge,
      risk: Math.min((edge.risk || 0) + extraRisk, 1)
    };
  });
}