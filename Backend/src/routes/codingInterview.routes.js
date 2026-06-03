const express = require("express");

const authMiddleware = require("../middlewares/auth.middleware");

const {
  generateQuestionController,
  reviewCodeController,
} = require("../controllers/codingInterview.controller");

const router = express.Router();

router.post("/generate", authMiddleware.authUser, generateQuestionController);


router.post("/review", authMiddleware.authUser, reviewCodeController);

module.exports = router;
