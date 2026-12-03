const express = require("express");
const cors = require("cors");
require("dotenv").config();

const connectDB = require("./config/db");
const authRoutes = require("./routes/authRoutes");
const questionRoutes = require("./routes/questionRoutes");
const userRoutes = require("./routes/userRoutes");
const adminRoutes = require("./routes/adminRoutes");
const { register, login, getProfile } = require("./controllers/authController");
const { getQuestions } = require("./controllers/questionController");
const { protect } = require("./middleware/authMiddleware");

const app = express();

// CORS configuration supporting configured origins + local dev
const allowedOrigins = (process.env.CLIENT_URL || "")
  .split(",")
  .map((origin) => origin.trim())
  .filter(Boolean);

app.use(
  cors({
    origin: (origin, callback) => {
      if (!origin || allowedOrigins.length === 0) {
        return callback(null, true);
      }
      if (
        allowedOrigins.includes(origin) ||
        origin.endsWith(".vercel.app") ||
        origin.startsWith("http://localhost:")
      ) {
        return callback(null, true);
      }
      return callback(new Error("CORS policy: origin not allowed"));
    },
    methods: ["GET", "POST", "PUT", "PATCH", "DELETE", "OPTIONS"],
    allowedHeaders: ["Content-Type", "Authorization"],
  })
);

app.use(express.json({ limit: "1mb" }));

// Health check routes (no DB required)
app.get("/", (req, res) => {
  res.status(200).json({
    success: true,
    message: "Placement Preparation Hub Backend Running",
  });
});

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    status: "ok",
    timestamp: new Date().toISOString(),
  });
});

// Ensure MongoDB connection is ready for all data/auth routes (serverless-safe)
const ensureDB = async (req, res, next) => {
  try {
    await connectDB();
    return next();
  } catch (error) {
    console.error("Database connection error:", error.message);
    return res.status(503).json({
      success: false,
      message: "Database connection unavailable",
    });
  }
};

app.use(ensureDB);

// Primary API Routes
app.use("/api/auth", authRoutes);
app.use("/api/questions", questionRoutes);
app.use("/api", userRoutes);
app.use("/api/admin", adminRoutes);

// Top-level convenience aliases for direct endpoint compatibility
app.post("/register", register);
app.post("/login", login);
app.get("/profile", protect, getProfile);
app.get("/questions", getQuestions);

// 404 Handler (Express 5 compatible)
app.use((req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Global Error Handler
app.use((err, req, res, next) => {
  console.error(err.stack || err.message);
  if (res.headersSent) {
    return next(err);
  }
  const statusCode = err.message && err.message.startsWith("CORS policy") ? 403 : 500;
  return res.status(statusCode).json({
    success: false,
    message: err.message || "Internal Server Error",
  });
});

// Start local server only when executed directly (not when imported by Vercel Serverless)
if (require.main === module) {
  const PORT = process.env.PORT || 5000;
  connectDB()
    .then(() => {
      app.listen(PORT, () => {
        console.log(`Server running on http://localhost:${PORT}`);
      });
    })
    .catch((error) => {
      console.error("Failed to start server:", error.message);
      process.exit(1);
    });
}

module.exports = app;
