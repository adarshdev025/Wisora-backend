const mongoose = require("mongoose");

const feedSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true
    },

    topic: {
      type: String,
      required: true
    },

    descriptions: {
      type: [String],
      required: true
    },

    image: {
      type: String,
      default: ""
    },

    interest: {
      type: String,
      required: true,
      index: true
    }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Feed", feedSchema);
