const diseaseRules = [
  {
    disease: "Common Cold",
    doctorType: "ENT Specialist",
    symptoms: ["cold", "cough", "runny nose", "sneezing", "sore throat"],
    precautions: ["Drink warm fluids", "Take proper rest", "Avoid cold foods", "Use steam inhalation"]
  },
  {
    disease: "Viral Fever",
    doctorType: "General Physician",
    symptoms: ["fever", "body ache", "fatigue", "headache", "chills"],
    precautions: ["Stay hydrated", "Rest properly", "Monitor temperature", "Eat light meals"]
  },
  {
    disease: "Migraine",
    doctorType: "Neurologist",
    symptoms: ["headache", "nausea", "vomiting", "light sensitivity", "sound sensitivity"],
    precautions: ["Rest in a quiet room", "Avoid bright light", "Drink water", "Track triggers"]
  },
  {
    disease: "Acidity / Gastritis",
    doctorType: "Gastroenterologist",
    symptoms: ["acidity", "heartburn", "stomach pain", "bloating", "nausea"],
    precautions: ["Avoid spicy food", "Eat small meals", "Drink enough water", "Do not lie down immediately after eating"]
  },
  {
    disease: "Skin Allergy",
    doctorType: "Dermatologist",
    symptoms: ["rash", "itching", "redness", "swelling", "skin irritation"],
    precautions: ["Avoid possible allergens", "Keep the area clean", "Use mild skincare products", "Consult a skin specialist if it worsens"]
  },
  {
    disease: "Respiratory Infection",
    doctorType: "Pulmonologist",
    symptoms: ["shortness of breath", "cough", "chest pain", "fever", "wheezing"],
    precautions: ["Seek medical advice early", "Avoid dust and smoke", "Rest well", "Stay hydrated"]
  },
  {
    disease: "Diabetes Risk",
    doctorType: "Endocrinologist",
    symptoms: ["increased thirst", "frequent urination", "fatigue", "blurred vision", "weight loss"],
    precautions: ["Check blood sugar", "Reduce sugar intake", "Exercise regularly", "Consult a specialist"]
  },
  {
    disease: "Hypertension Risk",
    doctorType: "Cardiologist",
    symptoms: ["headache", "dizziness", "blurred vision", "chest pain", "fatigue"],
    precautions: ["Reduce salt intake", "Manage stress", "Check blood pressure", "Exercise regularly"]
  }
];

// Normalizes symptom input to make matching more reliable.
const normalizeSymptoms = (symptoms) => {
  return symptoms
    .map((symptom) => String(symptom).trim().toLowerCase())
    .filter(Boolean);
};

// Returns the best disease match using simple symptom scoring rules.
const predictDiseaseFromSymptoms = (symptoms) => {
  const normalizedSymptoms = normalizeSymptoms(symptoms);
  let bestMatch = null;
  let bestScore = 0;

  for (const rule of diseaseRules) {
    const matchedSymptoms = rule.symptoms.filter((symptom) => normalizedSymptoms.includes(symptom));
    const score = matchedSymptoms.length;

    if (score > bestScore) {
      bestScore = score;
      bestMatch = {
        disease: rule.disease,
        doctorType: rule.doctorType,
        precautions: rule.precautions,
        matchedSymptoms
      };
    }
  }

  if (!bestMatch) {
    return {
      disease: "General Health Concern",
      doctorType: "General Physician",
      precautions: [
        "Keep yourself hydrated",
        "Take proper rest",
        "Monitor your symptoms",
        "Visit a doctor for a complete diagnosis"
      ],
      matchedSymptoms: normalizedSymptoms
    };
  }

  return bestMatch;
};

module.exports = { predictDiseaseFromSymptoms };
