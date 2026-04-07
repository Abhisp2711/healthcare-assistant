const Doctor = require("../models/Doctor");

// Returns all doctors or filters them by specialization from the query string.
const getDoctors = async (req, res) => {
  try {
    const { specialization } = req.query;
    const filter = specialization
      ? { specialization: { $regex: specialization, $options: "i" } }
      : {};

    const doctors = await Doctor.find(filter).sort({ name: 1 });

    return res.status(200).json({
      success: true,
      count: doctors.length,
      doctors
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Returns one doctor by database id.
const getDoctorById = async (req, res) => {
  try {
    const doctor = await Doctor.findById(req.params.id);

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Doctor not found."
      });
    }

    return res.status(200).json({
      success: true,
      doctor
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { getDoctors, getDoctorById };
