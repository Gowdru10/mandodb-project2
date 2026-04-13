const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/taskController");

router.post("/", ctrl.createTask);
router.get("/", ctrl.getTasks);
router.put("/:id/status", ctrl.updateTaskStatus);

module.exports = router;