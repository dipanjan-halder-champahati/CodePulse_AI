const express = require("express");
const aiRoutes = require("./routes/ai.routes");
const authRoutes = require("./routes/auth.routes");
const { authMiddleware } = require("./middleware/auth");
const { creditChecker } = require("./middleware/rateLimiter");
const cors = require("cors");

const app = express();

// Allow multiple origins via env; fallback includes localhost and deployed frontend
const defaultAllowed = [
  "http://localhost:5173",
  "https://code-pulse-ai-e2jn.vercel.app",
];

const allowedOrigins = (process.env.FRONTEND_ORIGINS || "")
  .split(",")
  .map((o) => o.trim())
  .filter(Boolean);

const whitelist = allowedOrigins.length ? allowedOrigins : defaultAllowed;

const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl) and whitelisted origins
    if (!origin || whitelist.includes(origin)) {
      return callback(null, true);
    }
    return callback(new Error("Not allowed by CORS"));
  },
  credentials: true,
  optionsSuccessStatus: 200,
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
};

app.use(cors(corsOptions));

app.use(express.json());
app.use(authMiddleware);

app.get("/", (req, res) => {
  res.send("Hello, CodeCritic Here");
});

app.use("/auth", authRoutes);

app.use("/ai", creditChecker, aiRoutes);

module.exports = app;
