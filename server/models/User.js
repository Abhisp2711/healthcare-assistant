const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");

// Checks whether a password already looks like a bcrypt hash.
const isBcryptHash = (value) => typeof value === "string" && value.startsWith("$2");

const userSchema = new mongoose.Schema(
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
      required: [true, "Password is required"],
      minlength: 6
    },
    age: {
      type: Number,
      min: 0
    },
    gender: {
      type: String,
      enum: ["Male", "Female", "Other"]
    }
  },
  {
    timestamps: true
  }
);

// Hashes the password before saving the user document.
userSchema.pre("save", async function savePassword(next) {
  if (!this.isModified("password") || isBcryptHash(this.password)) {
    return next();
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
  return next();
});

// Compares a plain password with the stored hashed password.
userSchema.methods.matchPassword = async function matchPassword(enteredPassword) {
  return bcrypt.compare(enteredPassword, this.password);
};

module.exports = mongoose.model("User", userSchema);
