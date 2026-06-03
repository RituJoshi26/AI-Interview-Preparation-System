// import { useContext, useEffect } from "react";
// import { InterviewContext } from "../interview.context";
// import { useParams } from "react-router";
// import {
//   getAllInterviewReports,
//   generateInterviewReport,
//   getInterviewReportById,
//   generateResumePdf,
//   evaluateAnswer,
// } from "../services/interview.api";

// //mock interview
// const evaluateInterviewAnswer = async ({
//   question,
//   idealAnswer,
//   userAnswer,
// }) => {
//   try {
//     const response = await evaluateAnswer({
//       question,
//       idealAnswer,
//       userAnswer,
//     });

//     return response.evaluation;
//   } catch (error) {
//     console.log(error);
//   }
// };
// export const useInterview = () => {
//   const context = useContext(InterviewContext);
//   const { interviewId } = useParams();

//   if (!context) {
//     throw new Error("useInterview must be used within an InterviewProvider");
//   }

//   const { loading, setLoading, report, setReport, reports, setReports } =
//     context;

//   const generateReport = async ({
//     jobDescription,
//     selfDescription,
//     resumeFile,
//   }) => {
//     setLoading(true);
//     let response = null;
//     try {
//       response = await generateInterviewReport({
//         jobDescription,
//         selfDescription,
//         resumeFile,
//       });
//       setReport(response.interviewReport);
//     } catch (error) {
//       console.log(error);
//     } finally {
//       setLoading(false);
//     }

//     return response.interviewReport;
//   };

//   const getReportById = async (interviewId) => {
//     setLoading(true);
//     let response = null;
//     try {
//       response = await getInterviewReportById(interviewId);
//       setReport(response.interviewReport);
//     } catch (error) {
//       console.log(error);
//     } finally {
//       setLoading(false);
//     }
//     return response.interviewReport;
//   };

//   const getReports = async () => {
//     setLoading(true);
//     let response = null;
//     try {
//       response = await getAllInterviewReports();
//       setReports(response.interviewReports);
//     } catch (error) {
//       console.log(error);
//     } finally {
//       setLoading(false);
//     }

//     return response.interviewReports;
//   };

//   const getResumePdf = async (interviewReportId) => {
//     setLoading(true);
//     let response = null;
//     try {
//       response = await generateResumePdf({ interviewReportId });
//       const url = window.URL.createObjectURL(
//         new Blob([response], { type: "application/pdf" }),
//       );
//       const link = document.createElement("a");
//       link.href = url;
//       link.setAttribute("download", `resume_${interviewReportId}.pdf`);
//       document.body.appendChild(link);
//       link.click();
//     } catch (error) {
//       console.log(error);
//     } finally {
//       setLoading(false);
//     }
//   };

//   useEffect(() => {
//     if (interviewId) {
//       getReportById(interviewId);
//     } else {
//       getReports();
//     }
//   }, [interviewId]);

//   return {
//     loading,
//     report,
//     reports,
//     generateReport,
//     getReportById,
//     getReports,
//     getResumePdf,
//     evaluateInterviewAnswer,
//   };
// };

//mock interview

import { useContext, useEffect } from "react";
import { InterviewContext } from "../interview.context";
import { useParams } from "react-router";

import {
  getAllInterviewReports,
  generateInterviewReport,
  getInterviewReportById,
  generateResumePdf,
} from "../services/interview.api";
import { generateCustomResume } from "../services/interview.api";

export const useInterview = () => {
  const context = useContext(InterviewContext);
  const { interviewId } = useParams();

  if (!context) {
    throw new Error("useInterview must be used within an InterviewProvider");
  }

  const { loading, setLoading, report, setReport, reports, setReports } =
    context;

  const generateReport = async ({
    jobDescription,
    selfDescription,
    resumeFile,
  }) => {
    setLoading(true);

    let response = null;

    try {
      response = await generateInterviewReport({
        jobDescription,
        selfDescription,
        resumeFile,
      });

      setReport(response.interviewReport);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }

    return response?.interviewReport;
  };

  const getReportById = async (interviewId) => {
    setLoading(true);

    let response = null;

    try {
      response = await getInterviewReportById(interviewId);

      setReport(response.interviewReport);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }

    return response?.interviewReport;
  };

  const getReports = async () => {
    setLoading(true);

    let response = null;

    try {
      response = await getAllInterviewReports();

      setReports(response.interviewReports);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }

    return response?.interviewReports;
  };

  const getResumePdf = async (interviewReportId) => {
    setLoading(true);

    try {
      const response = await generateResumePdf({
        interviewReportId,
      });

      const url = window.URL.createObjectURL(
        new Blob([response], {
          type: "application/pdf",
        }),
      );

      const link = document.createElement("a");

      link.href = url;
      link.setAttribute("download", `resume_${interviewReportId}.pdf`);

      document.body.appendChild(link);

      link.click();

      link.remove();
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };
  const buildCustomResume = async (interviewId, formData) => {
    const blob = await generateCustomResume(interviewId, formData);

    const url = window.URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download = "resume.pdf";

    link.click();
  };
  useEffect(() => {
    if (interviewId) {
      getReportById(interviewId);
    } else {
      getReports();
    }
  }, [interviewId]);

  return {
    loading,
    report,
    reports,
    generateReport,
    getReportById,
    getReports,
    getResumePdf,
    generateCustomResume,
    buildCustomResume,
  };
};
