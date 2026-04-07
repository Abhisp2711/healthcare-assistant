const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

const tempUserSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Name is required"],
      trim: true
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      unique: true,
      lowercase: true,
      trim: true
    },
    password: {
      type: String,
      required: [true, "Password is required"]
    },
    otp: {
      type: String,
      required: [true, "OTP is required"]
    },
    otpExpiry: {
      type: Date,
      required: [true, "OTP expiry time is required"]
    }
  },
  {
    timestamps: true
  }
);

// Automatically removes expired temporary users from the collection.
tempUserSchema.index({ otpExpiry: 1 }, { expireAfterSeconds: 0 });

// Hashes the password before saving it in the temporary collection.
tempUserSchema.pre("save", async function savePassword(next) {
  if (!this.isModified("password")) {
    return next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  return next();
});

module.exports = mongoose.model("TempUser", tempUserSchema);
