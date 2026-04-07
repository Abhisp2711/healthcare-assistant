const express = require("express");
const { bookAppointment, getUserAppointments, cancelAppointment } = require("../controllers/appointmentController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, bookAppointment);
router.get("/", protect, getUserAppointments);
router.put("/:id/cancel", protect, cancelAppointment);

module.exports = router;
