const mongoose = require("mongoose");

const reminderSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },
    medicineName: {
      type: String,
      required: [true, "Medicine name is required"],
      trim: true
    },
    dosage: {
      type: String,
      required: [true, "Dosage is required"],
      trim: true
    },
    reminderTime: {
      type: Date,
      required: [true, "Reminder time is required"]
    },
    frequency: {
      type: String,
      enum: ["Once", "Daily", "Twice a day", "Weekly"],
      default: "Once"
    },
    notes: {
      type: String,
      trim: true
    },
    isCompleted: {
      type: Boolean,
      default: false
    }
  },
  {
    timestamps: true
  }
);

module.exports = mongoose.model("Reminder", reminderSchema);
