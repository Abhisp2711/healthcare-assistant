const nodemailer = require("nodemailer");

// Creates a reusable Gmail SMTP transporter.
const createTransporter = () => {
  const { EMAIL_USER, EMAIL_PASS } = process.env;

  if (!EMAIL_USER || !EMAIL_PASS) {
    throw new Error("EMAIL_USER and EMAIL_PASS must be configured to send OTP emails.");
  }

  return nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: EMAIL_USER,
      pass: EMAIL_PASS
    }
  });
};

// Sends the OTP verification email to the user.
const sendOtpEmail = async (email, otp, name) => {
  const transporter = createTransporter();

  await transporter.sendMail({
    from: process.env.EMAIL_USER,
    to: email,
    subject: "Verify your email - AI Smart Healthcare Assistant",
    html: `
      <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
        <h2 style="color: #12332b;">AI Smart Healthcare Assistant</h2>
        <p>Hello ${name || "User"},</p>
        <p>Your OTP for email verification is:</p>
        <div style="font-size: 28px; font-weight: bold; letter-spacing: 4px; color: #0f766e; margin: 20px 0;">
          ${otp}
        </div>
        <p>This OTP will expire in 5 minutes.</p>
        <p>If you did not request this registration, you can ignore this email.</p>
      </div>
    `
  });
};

module.exports = { sendOtpEmail };
