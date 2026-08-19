import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Server-side Gemini AI setup
const getGeminiClient = () => {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
};

// API: Health check
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", timestamp: new Date().toISOString() });
});

// API: AI Idea Reviewer & SIH Scoring Assistant
app.post("/api/analyze-idea", async (req, res) => {
  try {
    const { problemId, problemTitle, ministry, category, ideaTitle, ideaDescription, techStack, noveltyAspect, hardwareDetails } = req.body;

    const ai = getGeminiClient();
    if (!ai) {
      // Fallback structured simulation if no API key is provided
      return res.json({
        success: true,
        evaluation: {
          overallScore: 84,
          noveltyScore: 82,
          feasibilityScore: 88,
          impactScore: 85,
          techStackScore: 80,
          verdict: "Strong Contender with High Feasibility",
          strengths: [
            "Clear alignment with the problem statement objectives",
            "Pragmatic technology choices suitable for 36-hour hackathon execution",
            "Focus on real-world adoption and edge deployability"
          ],
          improvementAreas: [
            "Elaborate on data privacy and offline-first fallback capabilities",
            "Include quantifiable impact metrics (e.g., expected latency reduction or cost efficiency)",
            "Structure PPT slides following the exact 5-slide AICTE prescribed template"
          ],
          sihTip: "SIH evaluators heavily weight the live demo readiness. Ensure you build a functional PoC rather than just static UI prototypes.",
          suggestedArchitecture: "Frontend: React/Vite PWA, Backend: Node/Express microservice, ML Layer: Quantized ONNX/TensorFlow Lite model, DB: PostgreSQL with Redis caching.",
          keyQuestionsEvaluatorsWillAsk: [
            "How does this scale in rural areas with low network bandwidth?",
            "What is the cost of deployment per nodal unit?",
            "Have you benchmarked your model accuracy on Indian localized datasets?"
          ]
        }
      });
    }

    const prompt = `You are a Senior Technical Jury Member and Evaluator for the Smart India Hackathon (SIH 2026), organized by the Ministry of Education's Innovation Cell (MIC) and AICTE, Government of India.
Evaluate the following student team's hackathon project proposal against official SIH standards:

Problem Statement ID: ${problemId || "Not specified"}
Problem Title: ${problemTitle || "General Innovation"}
Ministry/Organization: ${ministry || "Not specified"}
Category: ${category || "Software"}

Team Solution Title: ${ideaTitle}
Solution Summary: ${ideaDescription}
Tech Stack Proposed: ${techStack}
Novelty & Differentiator: ${noveltyAspect || "Not specified"}
Hardware / Sensors Details (if any): ${hardwareDetails || "N/A"}

Please provide a structured and rigorous evaluation in valid JSON with this exact structure:
{
  "overallScore": number (out of 100),
  "noveltyScore": number (out of 100),
  "feasibilityScore": number (out of 100),
  "impactScore": number (out of 100),
  "techStackScore": number (out of 100),
  "verdict": string (short punchy phrase like "Exceptional Innovation - High Finalist Potential" or "Promising Concept - Needs Refinement"),
  "strengths": string[] (3 specific key strengths),
  "improvementAreas": string[] (3 actionable points to make their PPT and prototype unbeatable),
  "sihTip": string (specific SIH jury advice on demo, slides, or edge cases),
  "suggestedArchitecture": string (concise best-practice architectural flow),
  "keyQuestionsEvaluatorsWillAsk": string[] (3 tough questions the SIH jury at the Nodal Center will ask during the 3 rounds of mentoring)
}`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        temperature: 0.7,
      },
    });

    const text = response.text || "{}";
    const parsed = JSON.parse(text);
    return res.json({ success: true, evaluation: parsed });
  } catch (error: any) {
    console.error("Gemini Evaluation error:", error);
    return res.status(500).json({
      success: false,
      error: error.message || "Failed to analyze idea with AI",
    });
  }
});

// API: AI SIH Advisor Chatbot
app.post("/api/advisor-chat", async (req, res) => {
  try {
    const { messages } = req.body;
    const ai = getGeminiClient();

    if (!ai) {
      return res.json({
        reply: "Welcome to SIH 2026 Support! Key SIH guidelines: Each team must have 6 student members with at least 1 female member. Two mentors (1 academic + 1 industry) are permitted. All ideas must be submitted using the official 5-slide PPT format before the college internal hackathon deadline.",
      });
    }

    const conversationHistory = (messages || []).map((m: any) => `${m.role === 'user' ? 'User' : 'Assistant'}: ${m.content}`).join("\n");

    const prompt = `You are the official Smart India Hackathon (SIH 2026) AI Advisor and Helpdesk Agent for the Ministry of Education's Innovation Cell (MIC) and AICTE.
Provide accurate, encouraging, authoritative, and concise answers to student hackathon teams regarding:
- SIH 2026 Rules (6 members mandatory, at least 1 female student rule is strictly non-negotiable)
- Senior vs Junior Edition guidelines
- Hardware vs Software edition requirements
- PPT submission format (5 slides: Problem, Proposed Solution, Technical Architecture, Use Cases/Impact, Feasibility & Tech Stack)
- Mentors (Max 2 mentors: 1 internal faculty + 1 external industry expert)
- Internal College Hackathon nominations process
- Grand Finale 36-hour non-stop hackathon structure and 3 mentoring rounds
- Cash prize structure (₹1,00,000 per problem statement winning team)

Recent Conversation:
${conversationHistory}

Respond in clean, helpful Markdown format.`;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        temperature: 0.7,
      },
    });

    return res.json({ reply: response.text });
  } catch (error: any) {
    console.error("Advisor chat error:", error);
    return res.status(500).json({ error: "Failed to generate response" });
  }
});

// Setup Vite or static serving
async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`SIH 2026 Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
