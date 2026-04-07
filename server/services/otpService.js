const { randomInt } = require("crypto");

// Generates a secure 6-digit OTP string.
const generateOtp = () => {
  return randomInt(100000, 1000000).toString();
};

// Returns the OTP expiry date set to 5 minutes from now.
const getOtpExpiryTime = () => {
  return new Date(Date.now() + 5 * 60 * 1000);
};

module.exports = { generateOtp, getOtpExpiryTime };
