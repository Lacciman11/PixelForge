// middlewares/corsHandler.js
const cors = require("cors");

// ✅ CORS configuration
const corsOptions = {
  origin: "http://localhost:3000",
  credentials: true,
  methods: ["GET", "POST", "OPTIONS"],
  allowedHeaders: ["Content-Type"],
};

// ✅ Preflight + CORS Middleware
const preflightMiddleware = (req, res, next) => {
  res.header("Access-Control-Allow-Origin", "http://localhost:3000");
  res.header("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.header("Access-Control-Allow-Headers", "Content-Type");
  res.header("Access-Control-Allow-Credentials", "true");

  if (req.method === "OPTIONS") {
    console.log(`Handled Preflight: ${req.method} ${req.url}`);
    return res.sendStatus(204);
  }

  next();
};

module.exports = {
  corsOptions,
  preflightMiddleware,
};
