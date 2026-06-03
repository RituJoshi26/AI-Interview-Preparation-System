const { GoogleGenAI } = require("@google/genai");
const { z } = require("zod");
const { zodToJsonSchema } = require("zod-to-json-schema");
const puppeteer = require("puppeteer");

const ai = new GoogleGenAI({
  apiKey: process.env.GOOGLE_GENAI_API_KEY,
});
const mockInterviewQuestionsSchema = z.object({
  questions: z.array(z.string()),
});

const answerEvaluationSchema = z.object({
  score: z.number().min(0).max(10),

  strengths: z.array(z.string()),

  improvements: z.array(z.string()),

  feedback: z.string(),
});

const finalInterviewReportSchema = z.object({
  finalScore: z.number().min(0).max(100),

  summary: z.string(),

  strengths: z.array(z.string()),

  weaknesses: z.array(z.string()),

  recommendation: z.string(),

  questionEvaluations: z.array(
    z.object({
      question: z.string(),
      score: z.number().min(0).max(10),
      feedback: z.string(),
    }),
  ),
});
const interviewReportSchema = z.object({
  matchScore: z
    .number()
    .describe(
      "A score between 0 and 100 indicating how well the candidate's profile matches the job describe",
    ),
  technicalQuestions: z
    .array(
      z.object({
        question: z
          .string()
          .describe("The technical question can be asked in the interview"),
        intention: z
          .string()
          .describe("The intention of interviewer behind asking this question"),
        answer: z
          .string()
          .describe(
            "How to answer this question, what points to cover, what approach to take etc.",
          ),
      }),
    )
    .describe(
      "Technical questions that can be asked in the interview along with their intention and how to answer them",
    ),
  behavioralQuestions: z
    .array(
      z.object({
        question: z
          .string()
          .describe("The technical question can be asked in the interview"),
        intention: z
          .string()
          .describe("The intention of interviewer behind asking this question"),
        answer: z
          .string()
          .describe(
            "How to answer this question, what points to cover, what approach to take etc.",
          ),
      }),
    )
    .describe(
      "Behavioral questions that can be asked in the interview along with their intention and how to answer them",
    ),
  skillGaps: z
    .array(
      z.object({
        skill: z.string().describe("The skill which the candidate is lacking"),
        severity: z
          .enum(["low", "medium", "high"])
          .describe(
            "The severity of this skill gap, i.e. how important is this skill for the job and how much it can impact the candidate's chances",
          ),
      }),
    )
    .describe(
      "List of skill gaps in the candidate's profile along with their severity",
    ),
  preparationPlan: z
    .array(
      z.object({
        day: z
          .number()
          .describe("The day number in the preparation plan, starting from 1"),
        focus: z
          .string()
          .describe(
            "The main focus of this day in the preparation plan, e.g. data structures, system design, mock interviews etc.",
          ),
        tasks: z
          .array(z.string())
          .describe(
            "List of tasks to be done on this day to follow the preparation plan, e.g. read a specific book or article, solve a set of problems, watch a video etc.",
          ),
      }),
    )
    .describe(
      "A day-wise preparation plan for the candidate to follow in order to prepare for the interview effectively",
    ),
  title: z
    .string()
    .describe(
      "The title of the job for which the interview report is generated",
    ),
});

//mock interview

// const answerEvaluationSchema = z.object({
//   score: z.number().min(0).max(10),
//   strengths: z.array(z.string()),
//   improvements: z.array(z.string()),
//   feedback: z.string(),
// });
const codingQuestionSchema = z.object({
  title: z.string(),

  difficulty: z.string(),

  description: z.string(),

  constraints: z.array(z.string()),

  examples: z.array(
    z.object({
      input: z.string(),
      output: z.string(),
    }),
  ),

  starterCode: z.string(),
});

const codeReviewSchema = z.object({
  score: z.number(),

  strengths: z.array(z.string()),

  improvements: z.array(z.string()),

  complexity: z.string(),

  feedback: z.string(),
});

async function generateCodingQuestion({ role, difficulty }) {
  const prompt = `
You are a Senior FAANG Interviewer.

Generate one coding interview problem.

Role:
${role}

Difficulty:
${difficulty}

Return:

{
 title,
 difficulty,
 description,
 constraints,
 examples,
 starterCode
}

The question should be realistic and commonly asked in interviews.
`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",

    contents: prompt,

    config: {
      responseMimeType: "application/json",

      responseSchema: zodToJsonSchema(codingQuestionSchema),
    },
  });

  return JSON.parse(response.text);
}
async function reviewCode({ question, code }) {
  const prompt = `
You are a Senior Software Engineer.

Question:

${JSON.stringify(question)}

Candidate Code:

${code}

Evaluate:

1. Correctness
2. Readability
3. Optimization
4. Best Practices
5. Time Complexity

Return JSON.
`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",

    contents: prompt,

    config: {
      responseMimeType: "application/json",

      responseSchema: zodToJsonSchema(codeReviewSchema),
    },
  });

  return JSON.parse(response.text);
}
async function generateMockInterviewQuestions({
  technicalQuestions,
  behavioralQuestions,
}) {
  const prompt = `
  You are a Senior Technical Interviewer.

Generate EXACTLY 10 interview questions.

Requirements:
- 5 Technical Questions
- 5 Behavioral Questions
- Do NOT repeat questions
- Rephrase and improve existing questions
- Questions should be realistic and asked in actual interviews
- Difficulty progression:
  1-5 Easy
  6-10 Medium
  11-15 Hard
- Cover:
  * Fundamentals
  * Problem Solving
  * Best Practices
  * Performance Optimization
  * Debugging
  * Real-world Scenarios
  * System Design (if applicable)

Technical Questions:
${JSON.stringify(technicalQuestions)}

Behavioral Questions:
${JSON.stringify(behavioralQuestions)}

    Return only questions array.
    `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: zodToJsonSchema(mockInterviewQuestionsSchema),
    },
  });

  return JSON.parse(response.text);
}

async function generateFinalInterviewReport({ answers }) {
  const prompt = `
You are a Senior Technical Interviewer.

Evaluate the following interview.

${JSON.stringify(answers)}

Return JSON:

{
  "finalScore": number,
  "summary": string,
  "strengths": [],
  "weaknesses": [],
  "recommendation": string,
  "questionEvaluations": [
    {
      "question": "...",
      "score": 0-10,
      "feedback": "..."
    }
  ]
}

Rules:

- Evaluate every answer individually
- Give realistic scores
- Score based on:
  - Technical Accuracy
  - Communication
  - Problem Solving
  - Confidence
  - Depth of Knowledge

Then calculate an overall final score out of 100.
`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: zodToJsonSchema(finalInterviewReportSchema),
    },
  });

  return JSON.parse(response.text);
}
//..........

async function generateInterviewReport({
  resume,
  selfDescription,
  jobDescription,
}) {
  const prompt = `Generate an interview report for a candidate with the following details:
                        Resume: ${resume}
                        Self Description: ${selfDescription}
                        Job Description: ${jobDescription}
`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: zodToJsonSchema(interviewReportSchema),
    },
  });

  return JSON.parse(response.text);
}

async function generatePdfFromHtml(htmlContent) {
  const browser = await puppeteer.launch();
  const page = await browser.newPage();
  await page.setContent(htmlContent, { waitUntil: "networkidle0" });

  const pdfBuffer = await page.pdf({
    format: "A4",
    margin: {
      top: "20mm",
      bottom: "20mm",
      left: "15mm",
      right: "15mm",
    },
  });

  await browser.close();

  return pdfBuffer;
}

async function generateResumePdf({ resume, selfDescription, jobDescription }) {
  const resumePdfSchema = z.object({
    html: z
      .string()
      .describe(
        "The HTML content of the resume which can be converted to PDF using any library like puppeteer",
      ),
  });

  const prompt = `Generate resume for a candidate with the following details:
                        Resume: ${resume}
                        Self Description: ${selfDescription}
                        Job Description: ${jobDescription}

                        the response should be a JSON object with a single field "html" which contains the HTML content of the resume which can be converted to PDF using any library like puppeteer.
                        The resume should be tailored for the given job description and should highlight the candidate's strengths and relevant experience. The HTML content should be well-formatted and structured, making it easy to read and visually appealing.
                        The content of resume should be not sound like it's generated by AI and should be as close as possible to a real human-written resume.
                        you can highlight the content using some colors or different font styles but the overall design should be simple and professional.
                        The content should be ATS friendly, i.e. it should be easily parsable by ATS systems without losing important information.
                        The resume should not be so lengthy, it should ideally be 1-2 pages long when converted to PDF. Focus on quality rather than quantity and make sure to include all the relevant information that can increase the candidate's chances of getting an interview call for the given job description.
                    `;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: zodToJsonSchema(resumePdfSchema),
    },
  });

  const jsonContent = JSON.parse(response.text);

  const pdfBuffer = await generatePdfFromHtml(jsonContent.html);

  return pdfBuffer;
}
async function generateCustomResumePdf(data) {
  const schema = z.object({
    html: z.string(),
  });

  const prompt = `
You are an Expert Resume Writer.

Create ATS friendly resume.

Candidate Data:

${JSON.stringify(data)}

Rules:

- ATS Friendly
- Professional
- Tailored for target job
- Use keywords from target job
- No AI sounding text
- 1 Page
- Strong action verbs

Return:

{
 "html":"..."
}
`;

  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: zodToJsonSchema(schema),
    },
  });

  const html = JSON.parse(response.text);

  return await generatePdfFromHtml(html.html);
}
//mock interview

// ........

module.exports = {
  generateInterviewReport,
  generateResumePdf,
  generateMockInterviewQuestions,
  generateFinalInterviewReport,
  generateCustomResumePdf,
  generateCodingQuestion,
  reviewCode,
};
