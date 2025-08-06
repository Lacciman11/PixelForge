// models/Pin.js
const mongoose = require("mongoose");

const pinSchema = new mongoose.Schema({
  email: { type: String, required: true, index: true },
  pin: { type: String, required: true },
  createdAt: { type: Date, default: Date.now },
  expiresAt: { type: Date, required: true, index: { expires: "30m" } }, // Auto-expire after 30 minutes
});

module.exports = mongoose.model("Pin", pinSchema);