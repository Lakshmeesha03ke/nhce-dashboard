import express from "express";
import cors from "cors";
import { WebSocketServer } from "ws";
import { generateLiveData } from "./dataGenerator.js";

const app = express();
app.use(cors());
app.use(express.json());

// REST API (for dashboard)
app.get("/api/live", (req, res) => {
  const data = generateLiveData();
  res.json(data);
});

// Start HTTP server
const PORT = 3001;
const server = app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});

// WebSocket Server
const wss = new WebSocketServer({ server });

wss.on("connection", (ws) => {
  console.log("Dashboard connected via WebSocket");

  // Send live data every 5 seconds
  setInterval(() => {
    const data = generateLiveData();
    ws.send(JSON.stringify(data));
  }, 5000);
});
