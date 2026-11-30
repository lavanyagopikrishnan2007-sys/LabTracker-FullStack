const express = require("express");
const cors = require("cors");
require("dotenv").config();

const app = express();

const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Welcome route
app.get("/", (req, res) => {
    res.json({
        message: "Welcome to LabTrack Backend API!"
    });
});

// Health check route
app.get("/api/health", (req, res) => {
    res.json({
        status: "ok",
        service: "LabTrack API"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`LabTrack server running on port ${PORT}`);
});
