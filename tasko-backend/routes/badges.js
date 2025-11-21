// routes/badges.js
const express = require("express");
const router = express.Router();
const User = require("../models/User");

// Simulate badge logic based on reliability score
router.get("/:userId", async (req, res) => {
  try {
    const user = await User.findById(req.params.userId);
    if (!user) return res.status(404).json({ error: "User not found" });

    const badges = [];

    if (user.reliabilityScore >= 80) badges.push("Gold Badge");
    if (user.reliabilityScore >= 50) badges.push("Silver Badge");
    if (user.reliabilityScore >= 20) badges.push("Bronze Badge");

    res.json({ badges });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch badges" });
  }
});

module.exports = router;
