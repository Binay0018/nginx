const os = require("os");
const express = require("express");
const http = require("http");
const { WebSocketServer } = require("ws");

const app = express();
const server = http.createServer(app);

app.use(express.json());

// Existing API routes — unchanged
app.get("/api/health", (req, res) => {
    res.json({
        status: "success",
        message: "NotesHub API is running",
        server: "Node.js + Express",
        instance: os.hostname()
    });
});

app.get("/api/notes", (req, res) => {
    res.json({
        status: "success",
        notes: [
            { id: 1, title: "Learn Nginx" },
            { id: 2, title: "Learn Reverse Proxy" }
        ]
    });
});

// WebSocket server
const wss = new WebSocketServer({
    server,
    path: "/ws"
});

wss.on("connection", (ws) => {
    console.log("WebSocket client connected:", os.hostname());

    ws.send(JSON.stringify({
        type: "welcome",
        message: "Connected to NotesHub WebSocket",
        instance: os.hostname()
    }));

    ws.on("message", (message) => {
        console.log("Received:", message.toString());

        ws.send(JSON.stringify({
            type: "echo",
            message: message.toString(),
            instance: os.hostname()
        }));
    });

    ws.on("close", () => {
        console.log("WebSocket client disconnected");
    });
});

const PORT = 3000;

server.listen(PORT, "0.0.0.0", () => {
    console.log(`NotesHub API + WebSocket running on port ${PORT}`);
});