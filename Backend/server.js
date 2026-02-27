import express from "express";
import cors from "cors";
import authRouter from './auth.js';
import mongoose from 'mongoose';
import nodes from "./data/nodes.json" with { type: "json" };
import edges from "./data/edges.json" with { type: "json" };
import authRoutes from './auth.js'
import { buildGraph } from "./services/graphBuilder.js";
import { dijkstra } from "./services/dijkstra.js";
import { calculateRisk } from "./services/riskEngine.js";
import sosRouter from './sos.js'
import User from './models/User.js';
import dotenv from 'dotenv';
dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
mongoose.connect(process.env.MONGO_URI);
app.use("/auth", authRoutes);
app.use("/sos", sosRouter);
app.use("/auth", authRoutes);
app.get("/graph", (req, res) => {
  const currentHour = new Date().getHours();

  const graphWithRisk = edges.map(edge => ({
    ...edge,
    risk: calculateRisk(edge, currentHour)
  }));

  res.json({
    nodes: nodes || [],
    edges: edges || []
  });
});
app.get("/route", (req, res) => {
  const { from, to, mode } = req.query;

  if (!from || !to) return res.status(400).json({ error: "Start and end required" });

  const hour = new Date().getHours();
  const graph = buildGraph(nodes, edges, hour);

  const result = dijkstra(graph, from, to, mode || "fastest");

  if (!result) return res.status(404).json({ error: "No path found" });

  // result.path should be an array of node IDs
  res.json({
    route: result.path || []  // <-- frontend expects `route`
  });
});
app.post("/api/route", (req, res) => {
  const { start, end, mode, hour } = req.body;

  if (!start || !end) {
    return res.status(400).json({ error: "Start and end required" });
  }

  const graph = buildGraph(nodes, edges, hour ?? new Date().getHours());

  const result = dijkstra(graph, start, end, mode || "balanced");

  if (!result) {
    return res.status(404).json({ error: "No path found" });
  }

  res.json(result);
});
app.post("/api/sos", (req, res) => {
  console.log("🚨 SOS triggered");
  res.json({ message: "SOS activated" });
});
const PORT = 5000;
app.listen(PORT, () => {
  console.log(`SAFE-ROUTE running on port ${PORT}`);
});
