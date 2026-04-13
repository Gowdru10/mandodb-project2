const Employee = require("../models/Employee");

exports.getEmployees = async (req, res) => {
  const employees = await Employee.find();
  res.json(employees);
};