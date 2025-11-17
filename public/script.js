// Auto-detect backend URL (local or deployed)
const backendHost =
  (location.hostname === "localhost" || location.hostname === "127.0.0.1")
    ? `${location.protocol}//${location.hostname}:5000`                       // local backend
    : `https://YOUR-RENDER-BACKEND.onrender.com`;                             // replace after deployment

// WebSocket URL (auto picks ws:// or wss://)

const wsProtocol = backendHost.startsWith("https") ? "wss" : "ws";
const wsUrl = backendHost.replace(/^https?:\/\//, `${wsProtocol}://`);
const ws = new WebSocket(wsUrl);

async function fetchData() {
    let res = await fetch(`${backendHost}/api/live`);
    let data = await res.json();

    document.getElementById("power").textContent = data.power;
    document.getElementById("voltage").textContent = data.voltage;
    document.getElementById("current").textContent = data.current;
    document.getElementById("energy").textContent = data.energyToday;
    document.getElementById("time").textContent = data.timestamp;
}

setInterval(fetchData, 1000);
fetchData();