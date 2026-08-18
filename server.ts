import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

// Initialize Gemini
const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      "User-Agent": "aistudio-build",
    },
  },
});

app.use(express.json());

// API route for product generation
app.post("/api/generate-product", async (req, res) => {
  try {
    const { state } = req.body;
    
    if (!state) {
      return res.status(400).json({ error: "Missing engine state" });
    }

    const prompt = `
      You are the NEW LIFE DIGITAL PRODUCT ENGINE.
      Generate a complete, ready-to-list digital product based on the following state:
      
      HOUR: ${state.militaryHour} (Product Family: ${state.productFamily.title})
      JOURNEY STAGE: ${state.journeyStage}
      DESIGN STYLE: ${state.variation.style}
      TONE: ${state.variation.tone}
      BUYER PERSONA: ${state.variation.persona}
      PALETTE: ${state.variation.palette.name} (${state.variation.palette.colors.join(", ")})

      Strictly follow the "OUTPUT — COMPLETE PRODUCT PACKAGE" rules in the system instructions.
      Produce ONLY a JSON object with the following structure:
      {
        "title": "catchy title",
        "hook": "one-line hook",
        "description": "150-250 marketplace-ready words",
        "whatsIncluded": ["list of items with exact specs"],
        "designBrief": {
          "style": "primary style",
          "secondaryInfluence": "influence",
          "palette": {"name": "${state.variation.palette.name}", "colors": ${JSON.stringify(state.variation.palette.colors)}},
          "typography": "font pairings",
          "layoutHierarchy": "details",
          "visualMotifs": "motifs",
          "imageTreatment": "treatment"
        },
        "customizationGuide": "Canva-focused instructions",
        "sampleContent": "real usable examples with placeholders like [Baby Name]",
        "techSpecs": {
          "formats": "e.g. PDF, PNG, SVG",
          "dimensions": "specs",
          "resolution": "300 DPI"
        },
        "pricing": {
          "suggestedPrice": "$XX",
          "classification": "impulse/problem-solver/premium",
          "upsells": ["upsell 1", "upsell 2"]
        },
        "marketplace": {
          "seoTitle": "max 140 chars",
          "keywords": ["key1", "key2"],
          "categories": {"Etsy": "Category", "CreativeMarket": "Category"}
        },
        "mockups": ["mockup idea 1", "mockup idea 2", "mockup idea 3"],
        "validationHook": "social caption with emoji",
        "nextHourBridge": "one sentence bundle logic"
      }

      Ensure all content is specific to the journey stage (${state.journeyStage}) and product family (${state.productFamily.title}).
      Avoid medical advice. Focus on organization, celebration, and memory.
    `;

    const response = await ai.models.generateContent({
      model: "gemini-3.7-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const responseText = response.text;
    
    if (!responseText) {
      throw new Error("Empty response from Gemini");
    }

    const product = JSON.parse(responseText);

    res.json(product);
  } catch (error) {
    console.error("Generation error:", error);
    res.status(500).json({ error: "Failed to generate product" });
  }
});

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
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
