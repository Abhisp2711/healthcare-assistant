const Appointment = require("../models/Appointment");
const Doctor = require("../models/Doctor");

// Creates a new appointment for the logged-in user.
const bookAppointment = async (req, res) => {
  try {
    const { doctorId, date, reason } = req.body;

    if (!doctorId || !date) {
      return res.status(400).json({
        success: false,
        message: "Doctor and appointment date are required."
      });
    }

    const doctor = await Doctor.findById(doctorId);

    if (!doctor) {
      return res.status(404).json({
        success: false,
        message: "Selected doctor was not found."
      });
    }

    const existingAppointment = await Appointment.findOne({
      userId: req.user._id,
      doctorId,
      date: new Date(date)
    });

    if (existingAppointment) {
      return res.status(409).json({
        success: false,
        message: "You already booked this appointment slot."
      });
    }

    const appointment = await Appointment.create({
      userId: req.user._id,
      doctorId,
      date,
      reason
    });

    const populatedAppointment = await appointment.populate("doctorId", "name specialization availability consultationFee");

    return res.status(201).json({
      success: true,
      message: "Appointment booked successfully.",
      appointment: populatedAppointment
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Fetches every appointment booked by the logged-in user.
const getUserAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ userId: req.user._id })
      .populate("doctorId", "name specialization availability consultationFee")
      .sort({ date: 1 });

    return res.status(200).json({
      success: true,
      count: appointments.length,
      appointments
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Updates an appointment status to cancelled for the owner.
const cancelAppointment = async (req, res) => {
  try {
    const appointment = await Appointment.findById(req.params.id);

    if (!appointment) {
      return res.status(404).json({
        success: false,
        message: "Appointment not found."
      });
    }

    if (appointment.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You can only cancel your own appointments."
      });
    }

    appointment.status = "Cancelled";
    await appointment.save();

    return res.status(200).json({
      success: true,
      message: "Appointment cancelled successfully."
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { bookAppointment, getUserAppointments, cancelAppointment };
