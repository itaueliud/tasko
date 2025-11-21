const Task = require("../models/Task");
const User = require("../models/User");

exports.getDashboardStats = async (req, res) => {
  const totalUsers = await User.countDocuments();
  const totalTasks = await Task.countDocuments();
  const completedTasks = await Task.countDocuments({ status: "completed" });
  res.json({ totalUsers, totalTasks, completedTasks });
};
