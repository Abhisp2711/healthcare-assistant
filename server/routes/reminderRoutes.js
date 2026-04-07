const express = require("express");
const { createReminder, getUserReminders, completeReminder, deleteReminder } = require("../controllers/reminderController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, createReminder);
router.get("/", protect, getUserReminders);
router.put("/:id/complete", protect, completeReminder);
router.delete("/:id", protect, deleteReminder);

module.exports = router;
