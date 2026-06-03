const mongoose = require("mongoose");

const codingInterviewSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    question: {
      type: Object,
      required: true,
    },

    code: {
      type: String,
      default: "",
    },

    review: {
      type: Object,
      default: null,
    },

    score: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model("CodingInterview", codingInterviewSchema);
