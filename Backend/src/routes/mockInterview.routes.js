const express = require("express");

const router = express.Router();

const authMiddleware = require("../middlewares/auth.middleware");

const {
  startMockInterviewController,
  submitAnswerController,
  getMockInterviewSessionController,
  getFinalMockInterviewReportController,
} = require("../controllers/mockInterview.controller");

/**
 * Start Interview
 */
router.post("/start", authMiddleware.authUser, startMockInterviewController);

/**
 * Get Session
 */
router.get(
  "/:sessionId",
  authMiddleware.authUser,
  getMockInterviewSessionController,
);

/**
 * Submit Answer
 */
router.post(
  "/:sessionId/answer",
  authMiddleware.authUser,
  submitAnswerController,
);

/**
 * Final Report
 */
router.get(
  "/:sessionId/report",
  authMiddleware.authUser,
  getFinalMockInterviewReportController,
);

module.exports = router;
