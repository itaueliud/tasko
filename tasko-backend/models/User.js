const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  name: String,
  email: String,
  password: String,
  role: { type: String, enum: ["youth", "client", "admin"] },
  verified: Boolean,
  location: String,
  skills: [String],
  reliabilityScore: { type: Number, default: 0 },
  earnings: { type: Number, default: 0 },
});

module.exports = mongoose.model("User", userSchema);
