const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/db");
const { configureCloudinary } = require("./config/cloudinary");
const { notFound, errorHandler } = require("./middleware/errorMiddleware");
const { seedDefaultDoctors } = require("./services/seedDoctorService");

dotenv.config();

const app = express();

app.use(
  cors({
    origin: process.env.CLIENT_URL || true,
    credentials: true
  })
);
app.use(express.json());

app.get("/api/health", (req, res) => {
  res.status(200).json({
    success: true,
    message: "AI Smart Healthcare Assistant API is running."
  });
});

app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/predictions", require("./routes/predictionRoutes"));
app.use("/api/chatbot", require("./routes/chatbotRoutes"));
app.use("/api/doctors", require("./routes/doctorRoutes"));
app.use("/api/appointments", require("./routes/appointmentRoutes"));
app.use("/api/reminders", require("./routes/reminderRoutes"));

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5000;

// Bootstraps the server after connecting to the database and optional services.
const startServer = async () => {
  try {
    await connectDB();
    configureCloudinary();
    await seedDefaultDoctors();

    app.listen(PORT, () => {
      console.log(`Server running on http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error("Unable to start server:", error.message);
    process.exit(1);
  }
};

startServer();
