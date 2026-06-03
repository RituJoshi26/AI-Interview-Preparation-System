// import axios from "axios";

// const api = axios.create({
//   baseURL: "http://localhost:3000",
//   withCredentials: true,
// });

// //mock interview
// export const evaluateAnswer = async ({ question, idealAnswer, userAnswer }) => {
//   const response = await api.post("/api/mock-interview/evaluate", {
//     question,
//     idealAnswer,
//     userAnswer,
//   });

//   return response.data;
// };
// //...........
// /**
//  * @description Service to generate interview report based on user self description, resume and job description.
//  */
// export const generateInterviewReport = async ({
//   jobDescription,
//   selfDescription,
//   resumeFile,
// }) => {
//   const formData = new FormData();
//   formData.append("jobDescription", jobDescription);
//   formData.append("selfDescription", selfDescription);
//   formData.append("resume", resumeFile);

//   const response = await api.post("/api/interview/", formData, {
//     headers: {
//       "Content-Type": "multipart/form-data",
//     },
//   });

//   return response.data;
// };

// /**
//  * @description Service to get interview report by interviewId.
//  */
// export const getInterviewReportById = async (interviewId) => {
//   const response = await api.get(`/api/interview/report/${interviewId}`);

//   return response.data;
// };

// /**
//  * @description Service to get all interview reports of logged in user.
//  */
// export const getAllInterviewReports = async () => {
//   const response = await api.get("/api/interview/");

//   return response.data;
// };

// /**
//  * @description Service to generate resume pdf based on user self description, resume content and job description.
//  */
// export const generateResumePdf = async ({ interviewReportId }) => {
//   const response = await api.post(
//     `/api/interview/resume/pdf/${interviewReportId}`,
//     null,
//     {
//       responseType: "blob",
//     },
//   );

//   return response.data;
// };

//mock interview

import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:3000",
  withCredentials: true,
});

/**
 * Generate Interview Report
 */
export const generateInterviewReport = async ({
  jobDescription,
  selfDescription,
  resumeFile,
}) => {
  const formData = new FormData();

  formData.append("jobDescription", jobDescription);
  formData.append("selfDescription", selfDescription);
  formData.append("resume", resumeFile);

  const response = await api.post("/api/interview/", formData, {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });

  return response.data;
};

/**
 * Get Single Report
 */
export const getInterviewReportById = async (interviewId) => {
  const response = await api.get(`/api/interview/report/${interviewId}`);

  return response.data;
};

/**
 * Get All Reports
 */
export const getAllInterviewReports = async () => {
  const response = await api.get("/api/interview/");

  return response.data;
};

/**
 * Download Resume PDF
 */
export const generateResumePdf = async ({ interviewReportId }) => {
  const response = await api.post(
    `/api/interview/resume/pdf/${interviewReportId}`,
    null,
    {
      responseType: "blob",
    },
  );

  return response.data;
};

/* ==========================================
   MOCK INTERVIEW APIS
========================================== */

/**
 * Start Mock Interview
 */
export const startMockInterview = async (interviewReportId) => {
  const response = await api.post("/api/mock-interview/start", {
    interviewReportId,
  });

  return response.data;
};

/**
 * Get Session
 */
export const getMockInterviewSession = async (sessionId) => {
  const response = await api.get(`/api/mock-interview/${sessionId}`);

  return response.data;
};

/**
 * Submit Answer
 */
export const submitMockInterviewAnswer = async (sessionId, answer) => {
  const response = await api.post(`/api/mock-interview/${sessionId}/answer`, {
    answer,
  });

  return response.data;
};

/**
 * Get Final Report
 */
export const getMockInterviewReport = async (sessionId) => {
  const response = await api.get(`/api/mock-interview/${sessionId}/report`);

  return response.data;
};

export const generateCustomResume = async (interviewId, resumeData) => {
  const response = await api.post(
    `/api/interview/resume/custom/${interviewId}`,
    resumeData,
    {
      responseType: "blob",
    },
  );

  return response.data;
};
