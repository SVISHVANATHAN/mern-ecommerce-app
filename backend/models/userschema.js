const mongoose = require("mongoose");
const userSchema = new mongoose.Schema({
  name: {
    type: String,
    required: [true, "Name is required"],
    unique: true,
    trim: true
  },
  email: {
    type: String,
    required: [true, "Email is required"],
    unique: true,
    lowercase: true
  },
  password: {
    type: String,
    minlength: 3,
    required: [true, "Password is required"]
  },
  role: {
    type: String,
    enum: ["user", "admin"],
    default: "user"
  }
});
const User = mongoose.model("User", userSchema);
module.exports = User;