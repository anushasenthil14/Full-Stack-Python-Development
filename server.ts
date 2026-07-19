import { GoogleGenAI, Type } from "@google/genai";
import express from "express";
import path from "path";
import dotenv from "dotenv";
import { createServer as createViteServer } from "vite";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Initialize Gemini SDK with User-Agent header as required by skills
const ai = process.env.GEMINI_API_KEY
  ? new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    })
  : null;

// Mock fallback validation generator for local testing/fallback
function generateFallbackValidation(idea: string, industry: string, target: string) {
  const score = Math.floor(Math.random() * 25) + 65; // realistic 65-90 range
  return {
    score,
    strengths: [
      `Addresses a direct pain point for ${target}`,
      `Python-backed automation reduces overhead and enables rapid scaling`,
      `High modularity allows adding new features tailored to user feedback`
    ],
    weaknesses: [
      `Initial customer acquisition cost (CAC) in the ${industry} space might be high`,
      `Requires extensive data compliance and platform trust`,
      `Dependencies on external API integrations or regional validation structures`
    ],
    opportunities: [
      `Expanding into adjacent B2B consulting services for automated reporting`,
      `Implementing machine learning to offer predictive insights over time`,
      `Strategic partnerships with incubators and accelerators in the ${industry} sector`
    ],
    threats: [
      `Rapid emergence of copycats or open-source alternatives`,
      `Potential shifts in government regulation regarding automated ${industry} services`,
      `Technical debt if initial code scales too quickly without microservices migration`
    ],
    competitors: [
      {
        name: `Legacy Manual Consultants`,
        strength: `Highly personalized trust and deep human connection.`,
        weakness: `Very expensive, slow turnaround time, and non-scalable.`
      },
      {
        name: `Generic DIY Templates`,
        strength: `Extremely cheap or free to start with.`,
        weakness: `No customized feedback, static reports, and lacks interactive assistance.`
      }
    ],
    monetization: [
      "Freemium Tier: Free basic assessment with paid detailed analysis PDF",
      "SaaS Subscription: $29/month for active monitoring, integrations, and continuous updates",
      "Enterprise/Custom: Customized white-labeled dashboards for incubators or government bodies"
    ],
    verdict: `Your idea "${idea}" has strong potential, particularly because it optimizes a manual workflow. Next steps should focus on creating a minimal viable product (MVP) using Python full-stack technologies and gathering immediate feedback from 10 actual target users.`
  };
}

// API Route for Startup Validation
app.post("/api/validate-startup", async (req, res) => {
  const { idea, industry, target, monetization } = req.body;

  if (!idea) {
    return res.status(400).json({ error: "Startup idea is required" });
  }

  // If Gemini is not configured, send fallback immediately (graceful handling)
  if (!ai) {
    console.log("Gemini API Key missing, serving high-fidelity fallback response.");
    const fallback = generateFallbackValidation(idea, industry || "General Tech", target || "Early Adopters");
    return res.json({ ...fallback, isFallback: true });
  }

  try {
    const prompt = `
      You are an expert venture capitalist, startup advisor, and full-stack Python systems architect. 
      Analyze this startup idea thoroughly and provide a structured professional evaluation:
      
      Startup Name/Idea: ${idea}
      Industry Sector: ${industry || "Technology"}
      Target Audience: ${target || "General Consumers"}
      Planned Monetization: ${monetization || "Subscription SaaS"}
      
      Provide your analysis strictly matching the requested JSON schema.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        systemInstruction: "You are a professional Startup Validator and business analysis agent. Return clear, objective, and realistic assessments of startup ideas. Do not inflate scores. Give highly structured feedback.",
        responseMimeType: "application/json",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            score: { 
              type: Type.INTEGER, 
              description: "A business feasibility and viability score from 0 to 100 based on market fit, python automation potential, scalability, and target audience alignment." 
            },
            strengths: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING }, 
              description: "Key architectural or business strengths of this startup concept." 
            },
            weaknesses: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING }, 
              description: "Critical challenges, market entry barriers, or technical weaknesses of the concept." 
            },
            opportunities: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING }, 
              description: "Favorable external growth opportunities, integrations, or AI leverage areas." 
            },
            threats: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING }, 
              description: "Potential market threats, regulatory roadblocks, or strong competitive shifts." 
            },
            competitors: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING, description: "Name of a major competitor or type of competitor." },
                  strength: { type: Type.STRING, description: "Their primary advantage in the market." },
                  weakness: { type: Type.STRING, description: "Where they fall short or how our startup can outperform them." }
                },
                required: ["name", "strength", "weakness"]
              },
              description: "List of 2 primary competitors or competitor classes."
            },
            monetization: { 
              type: Type.ARRAY, 
              items: { type: Type.STRING }, 
              description: "Suggested revenue strategies or business models." 
            },
            verdict: { 
              type: Type.STRING, 
              description: "A highly expert, encouraging but realistic final recommendation and next logical milestones (2-4 sentences)." 
            }
          },
          required: ["score", "strengths", "weaknesses", "opportunities", "threats", "competitors", "monetization", "verdict"]
        }
      }
    });

    const text = response.text;
    if (!text) {
      throw new Error("No response text from Gemini API");
    }

    const report = JSON.parse(text.trim());
    return res.json({ ...report, isFallback: false });

  } catch (error: any) {
    console.error("Gemini Validation Error:", error);
    // Graceful fallback on API error
    const fallback = generateFallbackValidation(idea, industry || "General Tech", target || "Early Adopters");
    return res.json({ ...fallback, isFallback: true, errorMsg: error.message });
  }
});

// Vite Middleware & Static Serving Setup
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
    console.log(`Server running on port ${PORT}`);
  });
}

startServer();
