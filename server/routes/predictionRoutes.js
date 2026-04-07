const express = require("express");
const { predictDisease } = require("../controllers/predictionController");
const { protect } = require("../middleware/authMiddleware");

const router = express.Router();

router.post("/", protect, predictDisease);

module.exports = router;
