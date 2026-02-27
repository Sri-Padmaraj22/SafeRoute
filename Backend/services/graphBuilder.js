import { calculateRisk } from "./riskEngine.js";

export function buildGraph(nodes, edges, hour ) {
  const graph = {};

  nodes.forEach(node => {
    graph[node.id] = [];
  });

  edges.forEach(edge => {
    const risk = calculateRisk(edge, hour);

    graph[edge.from].push({
      node: edge.to,
      distance: edge.distance,
      risk
    });

    graph[edge.to].push({
      node: edge.from,
      distance: edge.distance,
      risk
    });
  });

  return graph;
}
