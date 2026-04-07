const Reminder = require("../models/Reminder");

// Creates a medicine reminder for the logged-in user.
const createReminder = async (req, res) => {
  try {
    const { medicineName, dosage, reminderTime, frequency, notes } = req.body;

    if (!medicineName || !dosage || !reminderTime) {
      return res.status(400).json({
        success: false,
        message: "Medicine name, dosage, and reminder time are required."
      });
    }

    const reminder = await Reminder.create({
      userId: req.user._id,
      medicineName,
      dosage,
      reminderTime,
      frequency,
      notes
    });

    return res.status(201).json({
      success: true,
      message: "Reminder created successfully.",
      reminder
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Returns reminders for the logged-in user ordered by time.
const getUserReminders = async (req, res) => {
  try {
    const reminders = await Reminder.find({ userId: req.user._id }).sort({ reminderTime: 1 });

    return res.status(200).json({
      success: true,
      count: reminders.length,
      reminders
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Marks a reminder as completed for the logged-in user.
const completeReminder = async (req, res) => {
  try {
    const reminder = await Reminder.findById(req.params.id);

    if (!reminder) {
      return res.status(404).json({
        success: false,
        message: "Reminder not found."
      });
    }

    if (reminder.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You can only update your own reminders."
      });
    }

    reminder.isCompleted = true;
    await reminder.save();

    return res.status(200).json({
      success: true,
      message: "Reminder marked as completed."
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Deletes a reminder that belongs to the logged-in user.
const deleteReminder = async (req, res) => {
  try {
    const reminder = await Reminder.findById(req.params.id);

    if (!reminder) {
      return res.status(404).json({
        success: false,
        message: "Reminder not found."
      });
    }

    if (reminder.userId.toString() !== req.user._id.toString()) {
      return res.status(403).json({
        success: false,
        message: "You can only delete your own reminders."
      });
    }

    await Reminder.deleteOne({ _id: reminder._id });

    return res.status(200).json({
      success: true,
      message: "Reminder deleted successfully."
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { createReminder, getUserReminders, completeReminder, deleteReminder };
