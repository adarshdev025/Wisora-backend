const mongoose = require("mongoose");

const userSchema = new mongoose.Schema({
  username: { type: String, unique: true, required: true },
  email:    { type: String, unique: true, required: true },
  password: { type: String, required: true },

  gender: {
    type: String,
    enum: ["male", "female", "other"],
  },

  interests: [String],

  avatar: { type: String, default: "" },
  bio: { type: String, default: "" },

}, { timestamps: true });
module.exports = mongoose.model("User", userSchema);