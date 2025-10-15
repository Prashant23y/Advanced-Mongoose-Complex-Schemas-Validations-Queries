const mongoose = require("mongoose");

const profileSchema = new mongoose.Schema({
  profileName: {
    type: String,
    required: [true, "Profile name is required"],
    enum: ["fb", "twitter", "github", "instagram"],
  },
  url: {
    type: String,
    required: [true, "URL is required"],
    validate: {
      validator: (v) =>
        /^(https?:\/\/)[\w.-]+(?:\.[\w.-]+)+[\w\-._~:/?#[\]@!$&'()*+,;=.]+$/.test(
          v
        ),
      message: "Invalid URL format",
    },
  },
});

const userSchema = new mongoose.Schema({
  name: { type: String, required: [true, "Name is required"] },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    match: [/^[^\s@]+@[^\s@]+\.[^\s@]+$/, "Invalid email format"],
  },
  password: {
    type: String,
    required: [true, "Password is required"],
    minlength: [6, "Password must be at least 6 characters long"],
  },
  profiles: [profileSchema],
});

const User = mongoose.model("User", userSchema);
module.exports = User;
