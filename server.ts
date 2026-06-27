import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json());

// Lazy-initialize Gemini SDK to prevent crashes if key is missing
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI | null {
  const key = process.env.GEMINI_API_KEY;
  if (!key || key === "MY_GEMINI_API_KEY") {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });
  }
  return aiClient;
}

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", time: new Date().toISOString() });
});

// 1. AI Chatbot API
app.post("/api/chat", async (req, res) => {
  const { messages } = req.body;
  const client = getGeminiClient();

  if (!client) {
    // Elegant fallback response
    const lastMsg = messages[messages.length - 1]?.content || "";
    let reply = "I would love to help you build that! As the Ezsites Assistant, I can confirm we have extensive experience in Web, Mobile, AI systems, and SaaS development. To get a detailed proposal or schedule a direct discovery call, please use our 'Book Discovery Call' form or try our AI Project Estimator!";
    if (lastMsg.toLowerCase().includes("pricing") || lastMsg.toLowerCase().includes("cost")) {
      reply = "At Ezsites, our projects typically start at $5,000 for standard MVP development and scale up to $100,000+ for enterprise AI systems and Web3 integrations. Try our 'AI Project Estimator' tool in the resources section for a custom quote!";
    } else if (lastMsg.toLowerCase().includes("tech") || lastMsg.toLowerCase().includes("stack")) {
      reply = "We specialize in modern, scalable stacks: Next.js/React, Node.js/Express, Go, Python, PostgreSQL, MongoDB, Docker, GCP, AWS, and specialized smart contract languages for Web3 and Trading Bots.";
    }
    return res.json({ reply, source: "mock-fallback" });
  }

  try {
    // Format conversation history for Gemini
    const formattedHistory = messages.map((m: any) => ({
      role: m.role === "assistant" ? "model" : "user",
      parts: [{ text: m.content }]
    }));

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: formattedHistory,
      config: {
        systemInstruction: "You are Ezsites AI, the premium digital product engineering assistant for Ezsites software agency. Ezsites is an elite software engineering agency specializing in custom Web development, Mobile apps, SaaS platforms, AI Automation, Web3 systems, Trading Bots, and Telegram Mini Apps. Keep your responses crisp, professional, elegant, and highly helpful. Promote our speed (MVP in 4-6 weeks), expert engineers, and scale. Always maintain a luxurious, confidence-inspiring tech brand voice."
      }
    });

    res.json({ reply: response.text || "I'm here to assist you with any questions about Ezsites.", source: "gemini" });
  } catch (error: any) {
    console.error("Gemini Chat Error:", error);
    res.status(500).json({ error: error.message || "Failed to process chat" });
  }
});

// 2. AI Project Estimator API
app.post("/api/estimate", async (req, res) => {
  const { projectType, description, features, budgetRange, timelineRange } = req.body;
  const client = getGeminiClient();

  if (!client) {
    // Elegant fallback mock estimate
    const randomCost = Math.floor(Math.random() * (25000 - 8000) + 8000);
    const randomWeeks = Math.floor(Math.random() * (12 - 6) + 6);
    return res.json({
      costEstimate: `$${randomCost.toLocaleString()} - $${(randomCost * 1.5).toLocaleString()}`,
      timelineWeeks: `${randomWeeks} - ${randomWeeks + 4} Weeks`,
      techStack: ["React/Next.js", "Node.js Express", "PostgreSQL", "Tailwind CSS", "Vercel / Cloud Run"],
      phases: [
        { name: "Discovery & UX Blueprinting", duration: "2 Weeks", description: "Interactive wireframes and systems design." },
        { name: "Frontend & Core API Development", duration: "4 Weeks", description: "Building the scalable architecture and glassmorphic UI." },
        { name: "Testing, Integrations & Final Deployment", duration: "2 Weeks", description: "Rigorous QA, security audits, and production launch." }
      ],
      architecturalSummary: `Based on your request for a ${projectType}, we suggest a highly decoupled architecture. The frontend will leverage React/Next.js for optimized performance and loading speed. The backend will utilize a secure REST API with microservices where applicable. Security and scalability will be optimized from day one.`,
      source: "mock-fallback"
    });
  }

  try {
    const prompt = `Calculate a comprehensive project estimate for:
Project Type: ${projectType}
Description: ${description}
Target Features: ${features ? features.join(", ") : "Not specified"}
Stated Budget Preference: ${budgetRange || "Flexible"}
Stated Timeline Preference: ${timelineRange || "Flexible"}`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        systemInstruction: "You are an elite product architect at Ezsites. Your job is to return a strict JSON estimate for client project inquiries. Return a JSON object with: 'costEstimate' (string, e.g. '$12,000 - $18,000'), 'timelineWeeks' (string, e.g. '6 - 8 Weeks'), 'techStack' (array of strings, e.g. ['Next.js', 'PostgreSQL']), 'phases' (array of objects with 'name', 'duration', and 'description' keys), and 'architecturalSummary' (string, a paragraph of engineering recommendations). Be realistic, professional, and inspire engineering confidence.",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            costEstimate: { type: Type.STRING },
            timelineWeeks: { type: Type.STRING },
            techStack: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            phases: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  name: { type: Type.STRING },
                  duration: { type: Type.STRING },
                  description: { type: Type.STRING }
                },
                required: ["name", "duration", "description"]
              }
            },
            architecturalSummary: { type: Type.STRING }
          },
          required: ["costEstimate", "timelineWeeks", "techStack", "phases", "architecturalSummary"]
        }
      }
    });

    res.json({ ...JSON.parse(response.text || "{}"), source: "gemini" });
  } catch (error: any) {
    console.error("Gemini Estimator Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate estimate" });
  }
});

// 3. AI Proposal Generator API
app.post("/api/generate-proposal", async (req, res) => {
  const { clientName, projectTitle, description, budget, timeline, keyFeatures } = req.body;
  const client = getGeminiClient();

  if (!client) {
    return res.json({
      executiveSummary: `Ezsites is pleased to submit this proposal to partner with ${clientName} for the development of ${projectTitle || "your custom product"}. Our team of senior digital engineers will construct a responsive, state-of-the-art solution that aligns perfectly with your goals.`,
      scopeOfWork: [
        "Interactive Glassmorphic UI/UX Prototype design",
        "Full-stack scalable database architecture setup",
        "Third-party integrations & payment gateways setup",
        "Responsive cross-platform rendering and optimization"
      ],
      pricingTerms: `Total budget estimated at ${budget || "$15,000"}. Milestones split: 30% upfront initialization, 40% mid-project review, 30% on successful production release.`,
      timelineGantt: [
        { task: "Phase 1: Discovery & Figma Prototypes", start: "Week 1", end: "Week 2" },
        { task: "Phase 2: Database Schema & API Setup", start: "Week 3", end: "Week 4" },
        { task: "Phase 3: Frontend Custom Components", start: "Week 5", end: "Week 8" },
        { task: "Phase 4: Client Review, QA & Deployment", start: "Week 9", end: "Week 10" }
      ],
      legalNDA: "This proposal and all subsequent materials are covered under standard reciprocal Non-Disclosure Agreement protection. All intellectual property developed remains 100% owned by the Client upon final payment clearance.",
      source: "mock-fallback"
    });
  }

  try {
    const prompt = `Generate a full premium project proposal for:
Client: ${clientName}
Project: ${projectTitle}
Description: ${description}
Budget: ${budget}
Timeline: ${timeline}
Features: ${keyFeatures || "Not Specified"}`;

    const response = await client.models.generateContent({
      model: "gemini-3.5-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
        systemInstruction: "You are the Managing Director at Ezsites. Write an exceptional business proposal in strict JSON format. The JSON structure MUST have: 'executiveSummary' (string, formal elegant intro), 'scopeOfWork' (array of strings outlining precise phases), 'pricingTerms' (string outlining standard payment milestones), 'timelineGantt' (array of objects with keys 'task', 'start', 'end'), and 'legalNDA' (string detailing copyright, IP transfer, and confidential nature of the partnership). Keep it pristine, business-focused, and incredibly high-end.",
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            executiveSummary: { type: Type.STRING },
            scopeOfWork: {
              type: Type.ARRAY,
              items: { type: Type.STRING }
            },
            pricingTerms: { type: Type.STRING },
            timelineGantt: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  task: { type: Type.STRING },
                  start: { type: Type.STRING },
                  end: { type: Type.STRING }
                },
                required: ["task", "start", "end"]
              }
            },
            legalNDA: { type: Type.STRING }
          },
          required: ["executiveSummary", "scopeOfWork", "pricingTerms", "timelineGantt", "legalNDA"]
        }
      }
    });

    res.json({ ...JSON.parse(response.text || "{}"), source: "gemini" });
  } catch (error: any) {
    console.error("Gemini Proposal Error:", error);
    res.status(500).json({ error: error.message || "Failed to generate proposal" });
  }
});

// Serve static assets & Vite SPA frontend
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
