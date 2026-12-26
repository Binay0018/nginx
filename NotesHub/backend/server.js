const os = require("os");
const express = require("express");

const app = express();

app.use(express.json());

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


const PORT = 3000;

app.listen(PORT, "0.0.0.0", () => {
    console.log(`NotesHub API running on port ${PORT}`);
});