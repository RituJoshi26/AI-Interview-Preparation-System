const mongoose = require("mongoose");

const answerSchema = new mongoose.Schema(
  {
    question: String,

    userAnswer: String,

    score: {
      type: Number,
      default: 0,
    },

    strengths: [String],

    improvements: [String],

    feedback: String,
  },
  { _id: false },
);

const mockInterviewSessionSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "users",
      required: true,
    },

    interviewReport: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "InterviewReport",
      required: true,
    },

    currentQuestionIndex: {
      type: Number,
      default: 0,
    },

    completed: {
      type: Boolean,
      default: false,
    },

    questions: [String],

    answers: [answerSchema],

    finalScore: {
      type: Number,
      default: 0,
    },
  },
  {
    timestamps: true,
  },
);

module.exports = mongoose.model(
  "MockInterviewSession",
  mockInterviewSessionSchema,
);
