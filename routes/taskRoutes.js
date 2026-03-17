const express = require("express");
const router = express.Router();
const Task = require("../models/Task")
const {
  createTask,
  getTasks,
  createTaskWithCheck,
} = require("../controllers/taskController");

router.post("/tasks", createTask);
router.get("/tasks", getTasks);
router.post("/tasks/check", createTaskWithCheck);
router.put("/tasks/:id", async (req, res) => {
  try {
    const updatedTask = await Task.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );
    if (!updatedTask) return res.status(404).send("Task not found");
    res.json(updatedTask);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});
router.delete("/tasks/:id", async (req, res) => {
  try {
    const deletedTask = await Task.findByIdAndDelete(req.params.id);
    if (!deletedTask) return res.status(404).send("Task not found");
    res.json({ msg: "Task deleted successfully", data: deletedTask });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: err.message });
  }
});
module.exports = router;
