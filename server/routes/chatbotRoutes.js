const express = require("express");
const { sendChatMessage } = require("../controllers/chatbotController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, sendChatMessage);

module.exports = router;
