// server.js (use this exact code)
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

// Bind to environment PORT (Render sets this) or 5000 locally
const PORT = process.env.PORT || 5000;
const server = app.listen(PORT, () => {
  console.log(`Backend running at http://localhost:${PORT}`);
});

// Attach WebSocket server to the same HTTP server (no separate port)
const wss = new WebSocketServer({ server });

wss.on("connection", (ws) => {
  console.log("Dashboard connected via WebSocket");

  // Send live data every 5 seconds to connected client
  const interval = setInterval(() => {
    const data = generateLiveData();
    if (ws.readyState === ws.OPEN) ws.send(JSON.stringify(data));
  }, 5000);

  ws.on("close", () => clearInterval(interval));
});
