
import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import mongoose from "mongoose";

import { connectDB } from "./config/db.js";
import residentRoutes from "./routes/residents.js";
import attendanceRoutes from "./routes/attendance.js";

// Load environment variables
dotenv.config();

// Initialize Express FIRST
const app = express();

const PORT = Number(process.env.PORT) || 5000;
const CLIENT_URL =
  process.env.CLIENT_URL || "http://localhost:5173";

// Middleware
app.use(
  cors({
    origin: CLIENT_URL,
    credentials: true,
  })
);

app.use(express.json());

// Development-only demo API routes
// Authentication must be added before production use.
if (process.env.NODE_ENV === "development") {
  app.use("/api/residents", residentRoutes);
  app.use("/api/attendance", attendanceRoutes);
}

// Health check
app.get("/api/health", (req, res) => {
  res.json({
    status: "ok",
    service: "Veteran Hub API",
    database:
      mongoose.connection.readyState === 1
        ? "connected"
        : "disconnected",
    timestamp: new Date().toISOString(),
  });
});

// Start the server after connecting to MongoDB
async function startServer() {
  try {
    await connectDB();

    app.listen(PORT, "127.0.0.1", () => {
      console.log(
        `Veteran Hub API running at http://localhost:${PORT}`
      );
    });
  } catch (error) {
    console.error(
      "Server startup failed:",
      error.message
    );
    process.exit(1);
  }
}

startServer();