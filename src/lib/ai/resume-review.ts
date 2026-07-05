import { GoogleGenerativeAI } from "@google/generative-ai";

export interface ResumeAnalysis {
  summary: string;
  score: number;
  atsScore: number;
  technicalScore: number;
  hrScore: number;
  communicationScore: number;
  strengths: string[];
  weaknesses: string[];
  suggestions: string[];
}

function createFallbackAnalysis(text: string): ResumeAnalysis {
  const lower = text.toLowerCase();
  const hasMetrics = /\b\d+(%|x|k|m)?\b/.test(lower);
  const hasActionVerbs = /(built|launched|led|designed|implemented|improved|delivered|optimized)/i.test(lower);
  const hasKeywords = /(react|typescript|next|node|python|sql|aws|docker|system design|api)/i.test(lower);

  const score = Math.min(96, 68 + (hasMetrics ? 8 : 0) + (hasActionVerbs ? 6 : 0) + (hasKeywords ? 6 : 0));
  const atsScore = Math.min(96, 64 + (hasKeywords ? 11 : 0) + (hasMetrics ? 8 : 0));
  const technicalScore = Math.min(96, 60 + (hasKeywords ? 16 : 0));
  const hrScore = Math.min(96, 64 + (hasActionVerbs ? 10 : 0));
  const communicationScore = Math.min(96, 66 + (lower.includes("impact") || lower.includes("collaborated") ? 10 : 0));

  return {
    summary: "The resume has a solid foundation and is positioned well for growth-oriented roles.",
    score,
    atsScore,
    technicalScore,
    hrScore,
    communicationScore,
    strengths: [
      "Clear role progression",
      hasMetrics ? "Quantified impact" : "Strong work history",
      hasKeywords ? "Relevant technical keywords" : "Good domain alignment",
    ],
    weaknesses: [
      "Add more quantifiable outcomes",
      "Strengthen the summary section",
      "Highlight leadership and business impact",
    ],
    suggestions: [
      "Swap generic bullets with action-oriented, metric-backed achievements.",
      "Tailor the summary and skills section for a specific target role.",
      "Add one project that demonstrates measurable business impact.",
    ],
  };
}

export async function analyzeResumeText(text: string): Promise<ResumeAnalysis> {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return createFallbackAnalysis(text);
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `You are a senior recruiting and technical hiring advisor. Analyze the following resume text and return JSON with keys: summary, score, atsScore, technicalScore, hrScore, communicationScore, strengths (array), weaknesses (array), suggestions (array). Keep the feedback concise and practical. Resume text:\n\n${text.slice(0, 20000)}`;

    const result = await model.generateContent(prompt);
    const responseText = result.response.text();
    const cleaned = responseText.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(cleaned) as ResumeAnalysis;
    return parsed;
  } catch {
    return createFallbackAnalysis(text);
  }
}

export async function generateCoverLetter({ company, role, resumeText, jobDescription }: { company: string; role: string; resumeText: string; jobDescription?: string }) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    return {
      content: `Dear Hiring Team at ${company},\n\nI am excited to apply for the ${role} role. My background in building digital products and leading execution aligns well with your team, and I would bring a practical, product-minded approach to solving customer and business problems.\n\nI would welcome the opportunity to discuss how I can contribute to ${company} and help deliver strong outcomes for your customers and team.\n\nThank you for your consideration.\n\nSincerely,\n[Your Name]`,
    };
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `Write a polished, specific cover letter for the ${role} position at ${company}. Use the resume content below as evidence of experience and tailor the letter to the job description provided. Make it sound credible, modern, and tailored to a high-growth company. Keep it concise, professional, and under 300 words. Return only the cover letter text. Resume:\n\n${resumeText.slice(0, 18000)}\n\nJob description:\n\n${jobDescription ?? "No additional job description provided."}`;
    const result = await model.generateContent(prompt);
    return { content: result.response.text() };
  } catch {
    return {
      content: `Dear Hiring Team at ${company},\n\nI am excited to apply for the ${role} role. My background aligns well with the needs of your team, and I would welcome the opportunity to discuss how I can contribute to ${company} through thoughtful execution, strong product sense, and a collaborative mindset.\n\nThank you for your consideration.\n\nBest regards,\n[Your Name]`,
    };
  }
}

export async function generateJobMatch({ resumeText, jobDescription }: { resumeText: string; jobDescription: string }) {
  const apiKey = process.env.GEMINI_API_KEY;

  if (!apiKey) {
    const lowerResume = resumeText.toLowerCase();
    const lowerJob = jobDescription.toLowerCase();
    const keywords = Array.from(new Set((jobDescription.match(/[a-zA-Z+#.]+/g) || []).filter(Boolean).slice(0, 12)));
    const matched = keywords.filter((word) => lowerResume.includes(word.toLowerCase()));
    const matchScore = Math.min(96, 46 + matched.length * 4 + (lowerResume.includes("react") && lowerJob.includes("react") ? 8 : 0));
    return {
      matchScore,
      missingSkills: keywords.filter((word) => !lowerResume.includes(word.toLowerCase())).slice(0, 6),
      summary: `The resume is directionally aligned to the role, with a meaningful match in ${matched.slice(0, 4).join(", ")} and a few gaps to close for a stronger application.`,
    };
  }

  try {
    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });
    const prompt = `Compare the resume to the job description and return strict JSON with keys: matchScore (number), missingSkills (array of strings), summary (string). Keep the summary actionable and specific. Resume:\n\n${resumeText.slice(0, 18000)}\n\nJob Description:\n\n${jobDescription}`;
    const result = await model.generateContent(prompt);
    const responseText = result.response.text().replace(/```json|```/g, "").trim();
    return JSON.parse(responseText);
  } catch {
    return {
      matchScore: 72,
      missingSkills: ["Leadership", "System Design", "Metrics storytelling"],
      summary: "The profile is directionally aligned and would benefit from stronger positioning around leadership, architecture, and measurable impact.",
    };
  }
}
