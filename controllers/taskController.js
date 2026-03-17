const Task = require("../models/Task");

const createTask = async (req, res) => {
  try {
    const { title } = req.body;
    if (!title) return res.status(400).json({ msg: "Title is required" });

    const task = await Task.create({ title }); 
    res.status(201).json({ msg: "Task Created", data: task });
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server Error during creation", error: err.message });
  }
};
const getTasks = async (req, res) => {
  try {
    const tasks = await Task.find();
    res.status(200).json({ msg: "Tasks List", data: tasks });
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server Error", error: err.message });
  }
};
const createTaskWithCheck = async (req, res) => {
  try {
    const { title } = req.body;

    const exist = await Task.findOne({ title });
    if (exist) return res.status(400).json({ msg: "Task already exists" });

    const task = await Task.create({ title });
    res.status(201).json({ msg: "Task Created", data: task });
  } catch (err) {
    console.log(err);
    res.status(500).json({ msg: "Server Error", error: err.message });
  }
};

module.exports = {
  createTask,
  getTasks,
  createTaskWithCheck,
};
