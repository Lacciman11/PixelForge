// app.js
const express = require("express");
const mongoose = require("mongoose");
const cron = require("node-cron");
require("dotenv").config();

const app = express();

// ✅ CORS
const { corsOptions, preflightMiddleware } = require("./middlewares/corsHandler");
const cors = require("cors");
app.use(preflightMiddleware);
app.use(cors(corsOptions));

// ✅ JSON parser
app.use(express.json());

// ✅ Logger
app.use((req, res, next) => {
  console.log(`Request received: ${req.method} ${req.url}`);
  next();
});

// ✅ MongoDB
mongoose.connect(process.env.MONGODB_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
})
  .then(() => console.log("MongoDB connected"))
  .catch((err) => console.error("MongoDB connection error:", err));

// ✅ Import email service
const { sendPinEmail } = require("./services/emailService");

// ✅ Send PIN route
app.post("/api/v1/auth/send-pin", async (req, res) => {
  const { email } = req.body;
  if (!email) {
    return res.status(400).json({ status: "error", message: "Email is required" });
  }

  const pin = Math.floor(100000 + Math.random() * 900000).toString();
  const expiresAt = new Date(Date.now() + 30 * 60 * 1000);

  try {
    const Pin = require("./models/Pin");
    await Pin.create({ email, pin, expiresAt });

    await sendPinEmail({ to: email, pin });

    res.status(200).json({ status: "success", message: "PIN sent to email" });
  } catch (error) {
    console.error("Error sending PIN:", error.response?.body || error.stack);
    res.status(500).json({ status: "error", message: "Failed to send PIN" });
  }
});

// ✅ Verify PIN
app.post("/api/v1/auth/verify-pin", async (req, res) => {
  const { email, pin } = req.body;
  if (!email || !pin) {
    return res.status(400).json({ status: "error", message: "Email and PIN are required" });
  }

  try {
    const Pin = require("./models/Pin");
    const pinDoc = await Pin.findOne({ email, pin, expiresAt: { $gt: new Date() } });
    if (!pinDoc) {
      return res.status(400).json({ status: "error", message: "Invalid or expired PIN" });
    }

    await Pin.deleteOne({ _id: pinDoc._id });
    return res.status(200).json({ status: "success", message: "PIN verified" });
  } catch (error) {
    console.error("Error verifying PIN:", error.stack);
    return res.status(500).json({ status: "error", message: "Failed to verify PIN" });
  }
});

// ✅ Cron job to delete expired PINs every hour
cron.schedule("0 * * * *", async () => {
  try {
    const Pin = require("./models/Pin");
    await Pin.deleteMany({ expiresAt: { $lte: new Date() } });
    console.log("Expired PINs deleted");
  } catch (error) {
    console.error("Error deleting expired PINs:", error.stack);
  }
});

// ✅ Start server
app.listen(process.env.PORT, () => {
  console.log(`Server running on http://localhost:${process.env.PORT}`);
});
