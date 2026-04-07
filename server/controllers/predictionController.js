const { predictDiseaseFromSymptoms } = require("../services/predictionService");

// Predicts a likely disease using a rule-based symptom matching service.
const predictDisease = async (req, res) => {
  try {
    const { symptoms } = req.body;

    if (!Array.isArray(symptoms) || symptoms.length === 0) {
      return res.status(400).json({
        success: false,
        message: "Please provide at least one symptom."
      });
    }

    const prediction = predictDiseaseFromSymptoms(symptoms);

    return res.status(200).json({
      success: true,
      prediction
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { predictDisease };
