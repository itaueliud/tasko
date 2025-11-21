// routes/admin.js
const express = require("express");
const router = express.Router();
const User = require("../models/User");
const Task = require("../models/Task");

// Admin dashboard stats
router.get("/stats", async (req, res) => {
  try {
    const totalUsers = await User.countDocuments();
    const totalTasks = await Task.countDocuments();
    const completedTasks = await Task.countDocuments({ status: "completed" });

    res.json({ totalUsers, totalTasks, completedTasks });
  } catch (err) {
    res.status(500).json({ error: "Failed to fetch admin stats" });
  }
});

module.exports = router;
