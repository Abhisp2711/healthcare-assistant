const Doctor = require("../models/Doctor");

const defaultDoctors = [
  {
    name: "Dr. Aisha Verma",
    specialization: "General Physician",
    experience: 8,
    availability: "Mon - Sat, 10:00 AM - 4:00 PM",
    hospital: "City Care Hospital",
    consultationFee: 500,
    about: "Experienced in managing common infections, fever, and routine health concerns."
  },
  {
    name: "Dr. Rahul Mehta",
    specialization: "Cardiologist",
    experience: 12,
    availability: "Mon - Fri, 11:00 AM - 5:00 PM",
    hospital: "Heartline Medical Center",
    consultationFee: 900,
    about: "Focuses on blood pressure, chest discomfort, and preventive heart health."
  },
  {
    name: "Dr. Sneha Kapoor",
    specialization: "Dermatologist",
    experience: 7,
    availability: "Tue - Sat, 9:30 AM - 2:00 PM",
    hospital: "Skin Plus Clinic",
    consultationFee: 700,
    about: "Treats rashes, skin allergies, acne, and pigmentation concerns."
  },
  {
    name: "Dr. Imran Shaikh",
    specialization: "Neurologist",
    experience: 10,
    availability: "Mon - Thu, 2:00 PM - 7:00 PM",
    hospital: "Neuro Health Institute",
    consultationFee: 1100,
    about: "Helps patients with migraine, nerve pain, and neurological symptoms."
  },
  {
    name: "Dr. Pooja Nair",
    specialization: "Gastroenterologist",
    experience: 9,
    availability: "Mon - Sat, 1:00 PM - 6:00 PM",
    hospital: "Digestive Care Center",
    consultationFee: 850,
    about: "Specializes in acidity, stomach pain, digestive discomfort, and gut health."
  },
  {
    name: "Dr. Arjun Rao",
    specialization: "Pulmonologist",
    experience: 11,
    availability: "Wed - Sun, 10:00 AM - 3:00 PM",
    hospital: "BreathWell Hospital",
    consultationFee: 950,
    about: "Manages respiratory infections, wheezing, asthma, and breathing issues."
  }
];

// Seeds a basic doctor list when the collection is empty to support demos quickly.
const seedDefaultDoctors = async () => {
  const doctorCount = await Doctor.countDocuments();

  if (doctorCount > 0) {
    return;
  }

  await Doctor.insertMany(defaultDoctors);
  console.log("Default doctors inserted successfully.");
};

module.exports = { seedDefaultDoctors };
