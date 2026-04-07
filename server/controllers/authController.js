const User = require("../models/User");
const TempUser = require("../models/TempUser");
const { generateToken } = require("../services/tokenService");
const { sendOtpEmail } = require("../services/emailService");
const { generateOtp, getOtpExpiryTime } = require("../services/otpService");

// Sends an OTP and stores the user data temporarily before account creation.
const registerUser = async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!name || !email || !password) {
      return res.status(400).json({
        success: false,
        message: "Name, email, and password are required."
      });
    }

    if (password.length < 6) {
      return res.status(400).json({
        success: false,
        message: "Password must be at least 6 characters long."
      });
    }

    const normalizedEmail = email.toLowerCase();
    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      return res.status(409).json({
        success: false,
        message: "A user with this email already exists."
      });
    }

    const otp = generateOtp();
    const otpExpiry = getOtpExpiryTime();

    const existingTempUser = await TempUser.findOne({ email: normalizedEmail });

    if (existingTempUser) {
      existingTempUser.name = name;
      existingTempUser.password = password;
      existingTempUser.otp = otp;
      existingTempUser.otpExpiry = otpExpiry;
      await existingTempUser.save();
    } else {
      await TempUser.create({
        name,
        email: normalizedEmail,
        password,
        otp,
        otpExpiry
      });
    }

    await sendOtpEmail(normalizedEmail, otp, name);

    return res.status(200).json({
      success: true,
      message: "OTP sent successfully. Please verify your email before completing registration."
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Verifies the OTP and creates the actual user account.
const verifyOtp = async (req, res) => {
  try {
    const { email, otp } = req.body;

    if (!email || !otp) {
      return res.status(400).json({
        success: false,
        message: "Email and OTP are required."
      });
    }

    const normalizedEmail = email.toLowerCase();
    const tempUser = await TempUser.findOne({ email: normalizedEmail });

    if (!tempUser) {
      return res.status(404).json({
        success: false,
        message: "No pending registration found for this email."
      });
    }

    if (tempUser.otpExpiry < new Date()) {
      await TempUser.deleteOne({ _id: tempUser._id });

      return res.status(400).json({
        success: false,
        message: "OTP has expired. Please register again to get a new OTP."
      });
    }

    if (tempUser.otp !== otp) {
      return res.status(400).json({
        success: false,
        message: "Invalid OTP."
      });
    }

    const existingUser = await User.findOne({ email: normalizedEmail });

    if (existingUser) {
      await TempUser.deleteOne({ _id: tempUser._id });

      return res.status(409).json({
        success: false,
        message: "A user with this email already exists."
      });
    }

    const user = await User.create({
      name: tempUser.name,
      email: tempUser.email,
      password: tempUser.password
    });

    await TempUser.deleteOne({ _id: tempUser._id });

    return res.status(201).json({
      success: true,
      message: "Email verified successfully. Your account has been created.",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email
      },
      token: generateToken(user._id)
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Logs in an existing user and returns a fresh JWT token.
const loginUser = async (req, res) => {
  try {
    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json({
        success: false,
        message: "Email and password are required."
      });
    }

    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user || !(await user.matchPassword(password))) {
      return res.status(401).json({
        success: false,
        message: "Invalid email or password."
      });
    }

    return res.status(200).json({
      success: true,
      message: "Login successful.",
      user: {
        _id: user._id,
        name: user.name,
        email: user.email,
        age: user.age,
        gender: user.gender
      },
      token: generateToken(user._id)
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

// Returns the currently authenticated user's profile.
const getUserProfile = async (req, res) => {
  try {
    return res.status(200).json({
      success: true,
      user: req.user
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

module.exports = { registerUser, verifyOtp, loginUser, getUserProfile };
