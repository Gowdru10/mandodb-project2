const Task = require("../models/Task");

// CREATE
exports.createTask = async (req, res) => {
  const task = await Task.create(req.body);
  res.status(201).json(task);
};

// GET ALL
exports.getTasks = async (req, res) => {
  const tasks = await Task.find({ isDeleted: false }).populate("assignedTo");
  res.json(tasks);
};

// UPDATE STATUS
exports.updateTaskStatus = async (req, res) => {
  const task = await Task.findByIdAndUpdate(
    req.params.id,
    { status: req.body.status },
    { new: true }
  );
  res.json(task);
};