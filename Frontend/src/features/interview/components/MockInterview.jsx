import React, { useState, useEffect } from "react";

import SpeechRecognition, {
  useSpeechRecognition,
} from "react-speech-recognition";

import {
  startMockInterview,
  submitMockInterviewAnswer,
  getMockInterviewReport,
} from "../services/interview.api";

const MockInterview = ({ report }) => {
  const [loading, setLoading] = useState(false);

  const [sessionId, setSessionId] = useState(null);

  const [question, setQuestion] = useState("");

  const [answer, setAnswer] = useState("");

  const [evaluation, setEvaluation] = useState(null);

  const [completed, setCompleted] = useState(false);

  const [finalReport, setFinalReport] = useState(null);
  const QUESTION_TIME = 120; // 2 minutes

  const [timeLeft, setTimeLeft] = useState(QUESTION_TIME);
  const {
    transcript,
    listening,
    resetTranscript,
    browserSupportsSpeechRecognition,
  } = useSpeechRecognition();

  useEffect(() => {
    if (transcript) {
      setAnswer(transcript);
    }
  }, [transcript]);

  useEffect(() => {
    if (question) {
      speakQuestion(question);
    }
  }, [question]);

  useEffect(() => {
    return () => {
      window.speechSynthesis.cancel();
    };
  }, []);

  useEffect(() => {
    if (!sessionId || completed) return;

    if (timeLeft <= 0) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => prev - 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [timeLeft, sessionId, completed]);
  useEffect(() => {
    if (timeLeft !== 0 || loading) return;

    SpeechRecognition.stopListening();

    window.speechSynthesis.cancel();

    const autoAnswer =
      answer.trim().length > 0 ? answer : "No answer provided by candidate.";

    submitAnswer(autoAnswer);
  }, [timeLeft]);

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;

    return `${mins.toString().padStart(2, "0")}:${secs
      .toString()
      .padStart(2, "0")}`;
  };
  const handleStartInterview = async () => {
    try {
      setLoading(true);

      const data = await startMockInterview(report._id);

      setSessionId(data.sessionId);

      setQuestion(data.question);
      setTimeLeft(QUESTION_TIME);

      setCompleted(false);

      setEvaluation(null);

      setFinalReport(null);

      setAnswer("");
    } catch (error) {
      console.log(error);

      alert(error?.response?.data?.message || "Failed to start mock interview");
    } finally {
      setLoading(false);
    }
  };

  const submitAnswer = async (answerToSubmit) => {
    if (!answerToSubmit?.trim()) {
      return;
    }

    try {
      setLoading(true);

      const data = await submitMockInterviewAnswer(sessionId, answerToSubmit);

      setAnswer("");

      resetTranscript();

      if (data.completed) {
        setCompleted(true);

        const reportData = await getMockInterviewReport(sessionId);

        setFinalReport(reportData);
      } else {
        setQuestion(data.nextQuestion);

        setTimeLeft(QUESTION_TIME);
      }
    } catch (error) {
      console.log(error);

      alert(error?.response?.data?.message || "Failed to submit answer");
    } finally {
      setLoading(false);
    }
  };

  const handleSubmitAnswer = async () => {
    if (!answer.trim()) {
      return alert("Please enter an answer");
    }

    await submitAnswer(answer);
  };

  const startListening = () => {
    window.speechSynthesis.cancel();

    resetTranscript();

    SpeechRecognition.startListening({
      continuous: true,
      language: "en-US",
    });
  };

  const speakQuestion = (text) => {
    if (!text) return;

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    utterance.lang = "en-US";
    utterance.rate = 0.95;
    utterance.pitch = 1;
    utterance.volume = 1;

    window.speechSynthesis.speak(utterance);
  };

  const stopListening = () => {
    SpeechRecognition.stopListening();
  };

  if (!browserSupportsSpeechRecognition) {
    return (
      <div style={{ padding: "2rem" }}>
        Speech Recognition is not supported in this browser.
      </div>
    );
  }
  if (!sessionId) {
    return (
      <div
        style={{
          padding: "2rem",
        }}
      >
        <h2>Mock Interview</h2>

        <p>
          Practice AI-generated interview questions based on your interview
          report.
        </p>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: "20px",
            padding: "12px 18px",
            background: "#111827",
            borderRadius: "10px",
          }}
        ></div>

        <button
          onClick={handleStartInterview}
          disabled={loading}
          style={{
            padding: "12px 20px",
            border: "none",
            borderRadius: "10px",
            background: "#2563eb",
            color: "#fff",
            cursor: "pointer",
            marginTop: "20px",
          }}
        >
          {loading ? "Starting Interview..." : "Start Mock Interview"}
        </button>
      </div>
    );
  }

  if (completed && finalReport) {
    const reportData = finalReport.report;

    return (
      <div
        style={{
          padding: "2rem",
          maxWidth: "1000px",
          margin: "0 auto",
        }}
      >
        <div
          style={{
            background: "#0f172a",
            padding: "30px",
            borderRadius: "16px",
            textAlign: "center",
            marginBottom: "25px",
            border: "1px solid #334155",
          }}
        >
          <h1>🎉 Interview Completed</h1>

          <div
            style={{
              fontSize: "3rem",
              fontWeight: "bold",
              color: "#22c55e",
              marginTop: "15px",
            }}
          >
            {finalReport.finalScore}%
          </div>

          <p style={{ color: "#94a3b8" }}>
            Overall Interview Performance Score
          </p>
        </div>

        {/* Summary */}
        <div
          style={{
            background: "#1e293b",
            padding: "25px",
            borderRadius: "16px",
            marginBottom: "20px",
          }}
        >
          <h2>📋 Summary</h2>
          <p>{reportData.summary}</p>
        </div>

        {/* Strengths */}
        <div
          style={{
            background: "#052e16",
            padding: "25px",
            borderRadius: "16px",
            marginBottom: "20px",
          }}
        >
          <h2>✅ Strengths</h2>

          <ul>
            {reportData.strengths?.map((item, index) => (
              <li key={index} style={{ marginBottom: "10px" }}>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Weaknesses */}
        <div
          style={{
            background: "#450a0a",
            padding: "25px",
            borderRadius: "16px",
            marginBottom: "20px",
          }}
        >
          <h2>⚠️ Areas For Improvement</h2>

          <ul>
            {reportData.weaknesses?.map((item, index) => (
              <li key={index} style={{ marginBottom: "10px" }}>
                {item}
              </li>
            ))}
          </ul>
        </div>

        {/* Recommendation */}
        <div
          style={{
            background: "#172554",
            padding: "25px",
            borderRadius: "16px",
            marginBottom: "20px",
          }}
        >
          <h2>💡 Recommendation</h2>

          <p>{reportData.recommendation}</p>
        </div>

        {/* Question Wise Breakdown */}
        <div
          style={{
            background: "#111827",
            padding: "25px",
            borderRadius: "16px",
          }}
        >
          <h2>📊 Question-wise Performance</h2>

          {reportData.questionEvaluations?.map((answer, index) => (
            <div
              key={index}
              style={{
                marginTop: "20px",
                padding: "20px",
                border: "1px solid #374151",
                borderRadius: "12px",
              }}
            >
              <h3>Question {index + 1}</h3>

              <p>
                <strong>Question:</strong>
                <br />
                {answer.question}
              </p>

              <p>
                <strong>Your Answer:</strong>
                <br />
                {finalReport.answers?.[index]?.userAnswer}
              </p>

              <p>
                <strong>Score:</strong>{" "}
                <span
                  style={{
                    color:
                      answer.score >= 8
                        ? "#22c55e"
                        : answer.score >= 5
                          ? "#eab308"
                          : "#ef4444",
                  }}
                >
                  {answer.score}/10
                </span>
              </p>

              <p>
                <strong>Feedback:</strong>
              </p>

              <p>{answer.feedback}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        padding: "2rem",
      }}
    >
      <h2>Mock Interview</h2>

      <div
        style={{
          background: "#1e293b",
          padding: "20px",
          borderRadius: "12px",
          marginBottom: "20px",
        }}
      >
        <h3>Question</h3>

        <p>{question}</p>

        <button
          onClick={() => speakQuestion(question)}
          style={{
            marginTop: "10px",
            padding: "8px 14px",
            border: "none",
            borderRadius: "8px",
            background: "#2563eb",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          🔊 Read Again
        </button>
      </div>

      <textarea
        value={answer}
        onChange={(e) => setAnswer(e.target.value)}
        placeholder="Write your answer here..."
        rows={8}
        style={{
          width: "100%",
          padding: "15px",
          borderRadius: "10px",
          resize: "vertical",
        }}
      />
      <div
        style={{
          display: "flex",
          gap: "10px",
          marginTop: "15px",
          alignItems: "center",
        }}
      >
        <button
          onClick={startListening}
          disabled={listening || timeLeft === 0}
          style={{
            padding: "10px 16px",
            borderRadius: "8px",
            border: "none",
            background: "#2563eb",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          🎤 Start Speaking
        </button>

        <button
          onClick={stopListening}
          disabled={!listening}
          style={{
            padding: "10px 16px",
            borderRadius: "8px",
            border: "none",
            background: "#dc2626",
            color: "#fff",
            cursor: "pointer",
          }}
        >
          ⏹ Stop Recording
        </button>

        <span
          style={{
            color: listening ? "#22c55e" : "#94a3b8",
            fontWeight: "bold",
          }}
        >
          {listening ? "Listening..." : "Microphone Idle"}
        </span>
      </div>

      <button
        onClick={handleSubmitAnswer}
        disabled={loading}
        style={{
          marginTop: "15px",
          padding: "12px 20px",
          border: "none",
          borderRadius: "10px",
          background: "#16a34a",
          color: "#fff",
          cursor: "pointer",
        }}
      >
        {loading ? "Submitting..." : "Submit Answer"}
      </button>
    </div>
  );
};

export default MockInterview;
