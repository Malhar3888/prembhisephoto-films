import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json({ limit: "10mb" }));

  // Initialize Gemini AI lazily/safely
  let aiClient: GoogleGenAI | null = null;
  function getAI() {
    if (!aiClient) {
      const apiKey = process.env.GEMINI_API_KEY;
      if (!apiKey) {
        throw new Error("GEMINI_API_KEY environment variable is not configured.");
      }
      aiClient = new GoogleGenAI({ apiKey });
    }
    return aiClient;
  }

  // Health check
  app.get("/api/health", (req, res) => {
    res.json({ status: "ok", app: "Prem Bhise Photo & Films" });
  });

  // AI Auto Tagging & Captioning endpoint
  app.post("/api/ai-autotag", async (req, res) => {
    try {
      const { title, location, category, photographerNote } = req.body;
      const ai = getAI();
      const prompt = `You are the lead photography curator at Prem Bhise Photo & Films, an ultra-luxury wedding photography brand.
Given these details about a wedding photo:
- Title: ${title || "Royal Wedding Photo"}
- Location: ${location || "Udaipur, India"}
- Category: ${category || "Wedding"}
- Photographer Notes: ${photographerNote || "Cinematic moment"}

Generate:
1. 5 luxury editorial tags (e.g. #RoyalWedding, #VogueWedding, #CinematicGold, #HeritageElegance)
2. A 2-sentence poetic luxury description suitable for a Vogue Wedding feature.

Return JSON in this format ONLY:
{
  "tags": ["Tag1", "Tag2", "Tag3", "Tag4", "Tag5"],
  "editorialDescription": "Your 2 sentence description"
}`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: {
          responseMimeType: "application/json",
        },
      });

      const text = response.text;
      if (text) {
        const parsed = JSON.parse(text);
        return res.json(parsed);
      }
      return res.status(500).json({ error: "Failed to generate AI tags" });
    } catch (err: any) {
      console.error("AI AutoTag error:", err.message);
      // Fallback tags if API key is not present or error
      return res.json({
        tags: ["#RoyalWedding", "#CinematicLighting", "#VogueEditorial", "#LuxuryBride", "#PremBhiseFilms"],
        editorialDescription: "Captured in magical light at an iconic heritage location, this moment reflects timeless elegance and everlasting emotion."
      });
    }
  });

  // AI Wedding Story Assistant endpoint
  app.post("/api/ai-story-gen", async (req, res) => {
    try {
      const { coupleName, location, venue } = req.body;
      const ai = getAI();
      const prompt = `Write a romantic 3-paragraph luxury wedding editorial snippet for couple "${coupleName}" married at "${venue}, ${location}" for Prem Bhise Photo & Films website. Include a romantic quote. Return JSON: { "storyText": "...", "storyQuote": "..." }`;

      const response = await ai.models.generateContent({
        model: "gemini-2.5-flash",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const text = response.text;
      if (text) {
        return res.json(JSON.parse(text));
      }
      return res.status(500).json({ error: "Failed to generate story" });
    } catch (err: any) {
      return res.json({
        storyText: `Set against the regal majesty of ${req.body.venue || 'a palace venue'}, ${req.body.coupleName || 'the couple'} celebrated an unforgettable multi-day luxury affair. Prem Bhise Photo & Films brought out the deep cinematic warmth and heirloom beauty of every ritual.`,
        storyQuote: `"Prem Bhise turned our wedding into an unforgettable cinematic story that feels like timeless royalty."`
      });
    }
  });

  // Booking confirmation & notifications API simulation
  app.post("/api/booking/submit", (req, res) => {
    const bookingData = req.body;
    const bookingCode = `PB-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
    
    // Simulate automated trigger of Email, WhatsApp, Calendar Event, Admin Notification
    res.json({
      success: true,
      bookingCode,
      message: "Booking request received successfully!",
      notificationsSent: {
        email: true,
        whatsApp: true,
        adminAlert: true,
        calendarFileGenerated: true
      },
      confirmedDetails: {
        ...bookingData,
        bookingCode
      }
    });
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
    console.log(`Prem Bhise Photo & Films server running at http://0.0.0.0:${PORT}`);
  });
}

startServer();
