import axios from "axios";

const API = axios.create({
  baseURL: "http://localhost:5000"
});

export const getGraph = () => axios.get("http://localhost:5000/graph");

export const getRoute = (from, to, mode) =>
  API.get(`/route?from=${from}&to=${to}&mode=${mode}`);

export const triggerSOS = () =>
  API.post("/api/sos");