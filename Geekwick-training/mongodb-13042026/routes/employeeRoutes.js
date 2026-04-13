const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/employeeController");

router.get("/", ctrl.getEmployees);

module.exports = router;