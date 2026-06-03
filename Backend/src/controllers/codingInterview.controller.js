const {
  generateCodingQuestion,
  reviewCode,
} = require("../services/ai.service");

const CodingInterview = require("../models/codingInterview.model");

async function generateQuestionController(req, res) {
  try {
    const question = await generateCodingQuestion({
      role: req.body.role || "Software Engineer",

      difficulty: req.body.difficulty || "Medium",
    });

    res.status(200).json(question);
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
}

async function reviewCodeController(req, res) {
  try {
    const { question, code } = req.body;

    const review = await reviewCode({
      question,
      code,
    });

    const interview = await CodingInterview.create({
      user: req.user.id,

      question,

      code,

      review,

      score: review.score,
    });

    res.status(200).json({
      review,
      interview,
    });
  } catch (err) {
    res.status(500).json({
      message: err.message,
    });
  }
}

module.exports = {
  generateQuestionController,
  reviewCodeController,
};
