const express = require("express");
const Task = require("../models/Task");
const router = express.Router();

router.post("/", async (req, res) => {
  const task = new Task({ ...req.body });
  await task.save();
  res.json(task);
});

router.get("/", async (req, res) => {
  const tasks = await Task.find({ status: "open" });
  res.json(tasks);
});

router.post("/:id/accept", async (req, res) => {
  const task = await Task.findById(req.params.id);
  task.acceptedBy = req.body.userId;
  task.status = "accepted";
  await task.save();
  res.json(task);
});

router.post("/:id/complete", async (req, res) => {
  const task = await Task.findById(req.params.id);
  task.status = "completed";
  await task.save();
  res.json(task);
});

module.exports = router;
