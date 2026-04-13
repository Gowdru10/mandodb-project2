const Intern = require("../models/Intern");

// CREATE
exports.createIntern = async (req, res) => {
  try {
    const intern = await Intern.create(req.body);
    res.status(201).json(intern);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ALL
exports.getInterns = async (req, res) => {
  try {
    const interns = await Intern.find({ isDeleted: false }).populate("departmentId");
    res.json(interns);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// GET ONE
exports.getInternById = async (req, res) => {
  try {
    const intern = await Intern.findById(req.params.id);
    res.json(intern);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// UPDATE
exports.updateIntern = async (req, res) => {
  try {
    const intern = await Intern.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json(intern);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

// SOFT DELETE
exports.deleteIntern = async (req, res) => {
  try {
    await Intern.findByIdAndUpdate(req.params.id, { isDeleted: true });
    res.json({ message: "Intern deleted" });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};