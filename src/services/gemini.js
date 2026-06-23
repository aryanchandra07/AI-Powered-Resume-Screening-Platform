import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(
  import.meta.env.VITE_GEMINI_API_KEY
);

export async function analyzeResume(
  resumeText,
  jobDescription
) {
  const model = genAI.getGenerativeModel({
    model: "gemini-2.5-flash",
  });

  const prompt = `
You are an AI Recruitment Analyst.

JOB DESCRIPTION:
${jobDescription}

CANDIDATE RESUME:
${resumeText}

IMPORTANT:
If the resume content appears empty, unreadable, corrupted, or insufficient, clearly state:
"Resume could not be properly parsed."

Do NOT create hypothetical candidates.

Instead provide:
- Parsing Status
- Extracted Skills (if any)
- Missing Information
- Suggestions to upload a clearer resume

If the resume is valid, provide:

1. Match Score
2. ATS Score
3. Candidate Summary
4. Matched Skills
5. Missing Skills
6. Strengths
7. Weaknesses
8. Technical Interview Questions
9. HR Interview Questions
10. Hiring Recommendation
`;

  const result = await model.generateContent(prompt);

  return result.response.text();
}