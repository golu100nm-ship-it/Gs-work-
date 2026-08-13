import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // Initialize Gemini AI Client lazily/safely
  const getGeminiClient = () => {
    const key = process.env.GEMINI_API_KEY;
    if (!key) return null;
    return new GoogleGenAI({
      apiKey: key,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  };

  // Health API
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", service: "GS WORK Marketplace Engine" });
  });

  // AI Service Generator Endpoint
  app.post("/api/ai/generate-service", async (req, res) => {
    try {
      const { category, topic, targetAudience } = req.body;
      const ai = getGeminiClient();

      if (!ai) {
        // Fallback response if GEMINI_API_KEY is not configured yet
        return res.json({
          title: `I will provide high-end ${topic || category || 'Digital'} solutions for enterprise clients`,
          category: category || "Website Development",
          description: `## Executive Overview\nProvide elite, high-converting digital services tailored for luxury brands and modern tech companies.\n\n### What's Included\n- Bespoke Architecture & Custom Deliverables\n- Pixel-Perfect Implementation\n- Full Commercial Rights & Source Files\n- 24/7 Priority Support & Dedicated Revisions`,
          suggestedPrice: 850,
          deliveryDays: 5,
          tags: ["Luxury", "Enterprise", "Bespoke", "Pro"],
          includedFeatures: [
            "Source Code / Original Files",
            "Commercial Usage License",
            "Priority Support",
            "Design & Code Documentation"
          ]
        });
      }

      const prompt = `You are the lead marketplace curation AI for 'GS WORK', an ultra-luxury digital services platform.
Generate a high-converting, professional service offer for a seller in the category "${category || 'UI/UX Design'}" about topic "${topic || 'Luxury Digital Solutions'}". Target audience: "${targetAudience || 'Global high-net-worth clients and tech companies'}".

Return a JSON object strictly conforming to this schema:
{
  "title": "A compelling 'I will...' title under 80 chars",
  "category": "The exact category name",
  "description": "In-depth markdown formatted professional service description with bullet points",
  "suggestedPrice": 750,
  "deliveryDays": 5,
  "tags": ["Tag1", "Tag2", "Tag3", "Tag4"],
  "includedFeatures": ["Feature 1", "Feature 2", "Feature 3", "Feature 4"]
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const parsed = JSON.parse(response.text || "{}");
      res.json(parsed);
    } catch (err: any) {
      console.error("AI Service Generation Error:", err);
      res.status(500).json({ error: "Failed to generate AI service description." });
    }
  });

  // AI Title Generator
  app.post("/api/ai/generate-title", async (req, res) => {
    try {
      const { keywords, category } = req.body;
      const ai = getGeminiClient();

      if (!ai) {
        return res.json({
          titles: [
            `I will craft bespoke ${keywords || 'digital'} solutions for high-growth tech brands`,
            `I will design an ultra-luxury ${keywords || 'modern'} architecture with 100% precision`,
            `I will engineer production-grade ${keywords || 'systems'} tailored to your exact scope`,
            `I will provide end-to-end ${keywords || 'services'} with priority executive support`,
            `I will build a high-converting ${keywords || 'platform'} with modern security standards`
          ]
        });
      }

      const prompt = `Generate 5 luxury, highly enticing marketplace titles for GS WORK starting with 'I will...' for keywords "${keywords}" in category "${category}". Return JSON with key "titles": ["title1", "title2", ...]`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const parsed = JSON.parse(response.text || '{"titles":[]}');
      res.json(parsed);
    } catch (err) {
      res.status(500).json({ error: "Title generation failed." });
    }
  });

  // AI Assistant & Concierge Endpoint
  app.post("/api/ai/assistant", async (req, res) => {
    try {
      const { query, conversationHistory } = req.body;
      const ai = getGeminiClient();

      if (!ai) {
        return res.json({
          reply: `Welcome to **GS WORK Concierge**! I am your AI Marketplace Assistant. Regarding "${query}", I recommend exploring our Pro Verified sellers in UI/UX Design and AI Services. All orders feature automated escrow, multi-currency support, and strict satisfaction guarantees. How can I assist with your project brief today?`
        });
      }

      const systemInstruction = `You are 'GS AI Assistant', the luxury concierge for 'GS WORK' (tagline: "Your Skills. Your Marketplace. Your Future.").
You assist clients in finding the best services, drafting project briefs, estimating timelines, recommending sellers, and answering marketplace questions.
If asked for direct contact, support, email, or WhatsApp, provide:
- Gmail: shagolu022@gmail.com
- WhatsApp: +91 9582023873 (9582023873)
Maintain a sophisticated, polished, luxury tone. Use concise markdown formatting.`;

      const contents = conversationHistory && Array.isArray(conversationHistory) && conversationHistory.length > 0
        ? [...conversationHistory, { role: "user", parts: [{ text: query }] }]
        : query;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents,
        config: {
          systemInstruction,
        },
      });

      res.json({ reply: response.text });
    } catch (err) {
      res.status(500).json({ error: "AI Assistant unavailable right now." });
    }
  });

  // AI Seller Matcher Endpoint
  app.post("/api/ai/match-seller", async (req, res) => {
    try {
      const { projectRequirement } = req.body;
      const ai = getGeminiClient();

      if (!ai) {
        return res.json({
          matchSummary: "Based on your project requirements, we recommend our top Pro Verified seller Elena Rostova (UI/UX) & Kaito Tanaka (AI Systems).",
          recommendedBudget: 1500,
          estimatedTime: "5 - 7 Days",
          keySkillsNeeded: ["React", "UI/UX", "Gemini API", "Tailwind"],
          suggestedServices: ["srv-1", "srv-2"]
        });
      }

      const prompt = `Analyze this client project requirement: "${projectRequirement}".
Provide an AI seller match analysis for GS WORK marketplace.
Return JSON strictly:
{
  "matchSummary": "A concise breakdown of why these skills match best",
  "recommendedBudget": 1800,
  "estimatedTime": "5-7 Days",
  "keySkillsNeeded": ["Skill 1", "Skill 2", "Skill 3"],
  "suggestedCategory": "UI/UX Design or AI Services"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      res.json(JSON.parse(response.text || "{}"));
    } catch (err) {
      res.status(500).json({ error: "Matching failed." });
    }
  });

  // AI Admin Intelligence Assistant Endpoint
  app.post("/api/admin/ai-assistant", async (req, res) => {
    try {
      const { prompt, actionType, marketplaceStats } = req.body;
      const ai = getGeminiClient();

      if (!ai) {
        return res.json({
          analysis: `[GS Neural Engine Fallback] Action: ${actionType || 'Marketplace Analysis'}\n\n- **Platform Status**: All systems operational. 0 Critical Fraud Flags.\n- **GMV Velocity**: $2,368,000 GMV tracked with 28% avg platform commission.\n- **Risk Score**: Low (0.02% dispute rate across 2,400+ completed orders).\n- **Top Opportunity**: Expand Pro Verified AI Agents category in Tokyo & Zurich hubs.\n\nExecutive Action: Approved for automated payout batching.`,
          anomalyAlerts: [
            { id: "ALRT-101", level: "info", title: "High Demand Surge", desc: "AI Agent & RAG Pipeline searches up +140% in Western Europe." },
            { id: "ALRT-102", level: "warning", title: "Rapid Order Completion", desc: "Seller 'Kaito Tanaka' completed 3 orders in <2 hours. Verification score 99.8%." }
          ],
          executiveRecommendation: "Consider raising commission rate for AI Services to 30% due to premium buyer demand."
        });
      }

      const systemInstruction = `You are 'GS WORK Neural Executive AI', the super-intelligent Admin Operations Assistant for GS WORK marketplace (Tagline: "Control. Protect. Grow.").
You analyze marketplace health, detect fraud/suspicious transactions, evaluate seller performance, summarize revenue trends, scan services for spam, and prioritize support tickets.
Provide crisp, structured, executive markdown responses. Always output professional insights formatted with bullet points and bold key numbers.`;

      const contents = `Action Required: ${actionType || 'General Intelligence'}
User Query: "${prompt || 'Summarize marketplace performance and security posture.'}"
Current Stats Context: ${JSON.stringify(marketplaceStats || {})}`;

      const response = await ai.models.generateContent({
        model: "gemini-3.6-flash",
        contents,
        config: {
          systemInstruction,
        },
      });

      res.json({
        analysis: response.text,
        timestamp: new Date().toISOString()
      });
    } catch (err) {
      res.status(500).json({ error: "AI Admin Assistant temporarily unavailable." });
    }
  });

  // Vite middleware setup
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
    console.log(`[GS WORK] Server running on http://0.0.0.0:${PORT}`);
  });
}

startServer();
