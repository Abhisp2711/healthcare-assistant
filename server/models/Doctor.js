const mongoose = require("mongoose");

const doctorSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Doctor name is required"],
      trim: true
    },
    specialization: {
      type: String,
      required: [true, "Specialization is required"],
      trim: true
    },
    experience: {
      type: Number,
      required: [true, "Experience is required"],
      min: 0
    },
    availability: {
      type: String,
      required: [true, "Availability is required"],
      trim: true
    },
    hospital: {
      type: String,
      trim: true
    },
    consultationFee: {
      type: Number,
      default: 500
    },
    about: {
      type: String,
      trim: true
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Doctor", doctorSchema);
