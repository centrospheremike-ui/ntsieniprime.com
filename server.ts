import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI, Type } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY || "",
  httpOptions: {
    headers: {
      'User-Agent': 'aistudio-build',
    }
  }
});

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // API Route for Name Generation
  app.post("/api/generate-names", async (req, res) => {
    try {
      const { name, surname, industry = "Mining Equipment Supplier" } = req.body;
      
      const prompt = `Michael Ronewa Ntsieni (27 years old) wants to open a ${industry}. 
      Generate 10 professional, punchy, and modern company names. 
      Some should use his name/initials, some should sound purely industrial/technical, and some should sound like a global supply giant.
      
      His details:
      First Name: ${name}
      Surname: ${surname}
      Age: 27
      
      Return the names in a clean JSON array of objects with 'name' and 'tagline' properties.`;

      // Try with a more stable model first or as fallback
      const modelsToTry = ["gemini-1.5-flash", "gemini-1.5-pro"];
      let response;
      let lastError;

      for (const modelName of modelsToTry) {
        try {
          response = await ai.models.generateContent({
            model: modelName,
            contents: prompt,
            config: {
              responseMimeType: "application/json",
              responseSchema: {
                type: Type.ARRAY,
                items: {
                  type: Type.OBJECT,
                  properties: {
                    name: { type: Type.STRING },
                    tagline: { type: Type.STRING }
                  },
                  required: ["name", "tagline"]
                }
              }
            }
          });
          if (response) break;
        } catch (e) {
          lastError = e;
          console.warn(`Model ${modelName} failed, trying next...`);
        }
      }

      if (response) {
        res.json({ names: JSON.parse(response.text || "[]") });
      } else {
        throw lastError || new Error("All models failed.");
      }
    } catch (error) {
      console.error("Gemini Error:", error);
      
      // Graceful fallback for Michael Ntsieni
      const fallbacks = [
        { name: "Ntsieni Mining Solutions", tagline: "Engineering the Future of Extraction" },
        { name: "Ronewa Equipment Supply", tagline: "Powering the African Mine" },
        { name: "Musina Industrial Systems", tagline: "Strategic Support for Heavy Industry" },
        { name: "MRN Precious Metals Supply", tagline: "Leading with Precision and Power" },
        { name: "Centrosphere Mining Hub", tagline: "Global Equipment Partner" }
      ];
      
      res.json({ 
        names: fallbacks, 
        warning: "AI Service currently busy. Displaying premium fallback names." 
      });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
