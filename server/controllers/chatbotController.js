const { getChatbotResponse } = require("../services/chatbotService");

// Handles rule-based chatbot messages for common healthcare questions.
const sendChatMessage = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Message is required."
      });
    }

    const response = getChatbotResponse(message);

    return res.status(200).json({
      success: true,
      response
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { sendChatMessage };
