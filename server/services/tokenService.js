const jwt = require("jsonwebtoken");

// Generates a signed JWT token for the given user id.
const generateToken = (id) => {
  return jwt.sign({ id }, process.env.JWT_SECRET, { expiresIn: "7d" });
};

module.exports = { generateToken };
