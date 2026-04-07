const chatbotRules = [
  {
    keywords: ["fever", "temperature", "viral"],
    reply:
      "For fever, drink enough water, take rest, and keep checking your temperature. If the fever stays high or lasts more than a couple of days, please consult a doctor."
  },
  {
    keywords: ["cold", "cough", "sore throat"],
    reply:
      "Common cold symptoms usually improve with rest, warm fluids, steam inhalation, and simple home care. If breathing becomes difficult, seek medical help quickly."
  },
  {
    keywords: ["headache", "migraine"],
    reply:
      "Headaches can happen due to stress, dehydration, lack of sleep, or migraine. Rest in a calm place, drink water, and get checked if the pain is severe or frequent."
  },
  {
    keywords: ["diet", "food", "nutrition"],
    reply:
      "A balanced diet with vegetables, fruits, protein, and enough water supports good health. Try to reduce highly processed food and added sugar."
  },
  {
    keywords: ["exercise", "workout", "fitness"],
    reply:
      "Regular walking, stretching, or light exercise for about 30 minutes most days can support heart health, mood, and weight management."
  },
  {
    keywords: ["appointment", "doctor", "book"],
    reply:
      "You can book an appointment from the Appointment page after choosing a doctor. Make sure to add the date and a short reason for the visit."
  },
  {
    keywords: ["reminder", "medicine", "tablet"],
    reply:
      "Medicine reminders help you stay on schedule. Add the medicine name, dosage, and reminder time, then allow browser notifications so the app can alert you."
  }
];

const emergencyKeywords = ["chest pain", "difficulty breathing", "unconscious", "severe bleeding"];

// Generates a rule-based reply for common healthcare-related questions.
const getChatbotResponse = (message) => {
  const normalizedMessage = message.trim().toLowerCase();

  if (emergencyKeywords.some((keyword) => normalizedMessage.includes(keyword))) {
    return {
      reply:
        "This sounds urgent. Please contact emergency medical services or go to the nearest hospital immediately.",
      suggestions: ["Find a nearby hospital", "Call emergency support", "Inform a family member"]
    };
  }

  const matchedRule = chatbotRules.find((rule) =>
    rule.keywords.some((keyword) => normalizedMessage.includes(keyword))
  );

  if (matchedRule) {
    return {
      reply: matchedRule.reply,
      suggestions: ["Book a doctor", "Check disease prediction", "Set a medicine reminder"]
    };
  }

  return {
    reply:
      "I can help with basic health guidance, doctor booking, disease prediction, and medicine reminders. Please describe your question in a little more detail.",
    suggestions: ["I have fever and cough", "How do I book an appointment?", "Set a medicine reminder"]
  };
};

module.exports = { getChatbotResponse };
