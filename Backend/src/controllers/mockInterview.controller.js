const MockInterviewSession = require("../models/mockInterviewSession.model");
const InterviewReport = require("../models/interviewReport.model");

const {
  generateMockInterviewQuestions,
  generateFinalInterviewReport,
} = require("../services/ai.service");

/**
 * Start Mock Interview
 */
async function startMockInterviewController(req, res) {
  try {
    const { interviewReportId } = req.body;

    const report = await InterviewReport.findById(interviewReportId);

    if (!report) {
      return res.status(404).json({
        message: "Interview report not found",
      });
    }

    let generatedQuestions;

    try {
      generatedQuestions = await generateMockInterviewQuestions({
        technicalQuestions: report.technicalQuestions,
        behavioralQuestions: report.behavioralQuestions,
      });
    } catch (error) {
      console.log("Gemini question generation failed.");
      console.log(error.message);

      generatedQuestions = {
        questions: [
          "Tell me about yourself and your professional background.",
          "Why are you interested in this role?",
          "Describe a challenging project you worked on and how you handled it.",
          "What are your greatest strengths?",
          "What is one weakness you are currently working to improve?",
          "Explain a situation where you had to solve a difficult technical problem.",
          "How do you handle tight deadlines and pressure?",
          "Describe a time when you worked as part of a team.",
          "How do you stay updated with new technologies in your field?",
          "Where do you see yourself in the next five years?",
        ],
      };
    }

    const session = await MockInterviewSession.create({
      user: req.user.id,
      interviewReport: interviewReportId,
      questions: generatedQuestions.questions,
    });

    res.status(201).json({
      message: "Mock interview started successfully",
      sessionId: session._id,
      question: session.questions[0],
      questionIndex: 0,
      totalQuestions: session.questions.length,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
}

/**
 * Get Session
 */
async function getMockInterviewSessionController(req, res) {
  try {
    const session = await MockInterviewSession.findById(req.params.sessionId);

    if (!session) {
      return res.status(404).json({
        message: "Session not found",
      });
    }

    res.status(200).json(session);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

/**
 * Submit Answer
 */
async function submitAnswerController(req, res) {
  try {
    const { answer } = req.body;

    const session = await MockInterviewSession.findById(req.params.sessionId);

    if (!session) {
      return res.status(404).json({
        message: "Session not found",
      });
    }

    if (session.completed) {
      return res.status(400).json({
        message: "Interview already completed",
      });
    }

    const currentQuestion = session.questions[session.currentQuestionIndex];

    session.answers.push({
      question: currentQuestion,
      userAnswer: answer,
    });

    session.currentQuestionIndex += 1;

    const interviewFinished =
      session.currentQuestionIndex >= session.questions.length;

    if (interviewFinished) {
      session.completed = true;

      const finalReport = await generateFinalInterviewReport({
        answers: session.answers,
      });

      session.finalScore = finalReport.finalScore;
    }

    await session.save();

    res.status(200).json({
      completed: interviewFinished,

      nextQuestion: !interviewFinished
        ? session.questions[session.currentQuestionIndex]
        : null,

      currentQuestionIndex: session.currentQuestionIndex,

      totalQuestions: session.questions.length,
    });
  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: error.message,
    });
  }
}

/**
 * Final Report
 */
async function getFinalMockInterviewReportController(req, res) {
  try {
    const session = await MockInterviewSession.findById(req.params.sessionId);

    if (!session) {
      return res.status(404).json({
        message: "Session not found",
      });
    }

    if (!session.completed) {
      return res.status(400).json({
        message: "Interview not completed yet",
      });
    }

    const finalReport = await generateFinalInterviewReport({
      answers: session.answers,
    });

    res.status(200).json({
      finalScore: finalReport.finalScore,
      report: finalReport,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
}

module.exports = {
  startMockInterviewController,
  submitAnswerController,
  getMockInterviewSessionController,
  getFinalMockInterviewReportController,
};
