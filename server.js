import express from "express";
import dotenv from "dotenv";
import cors from "cors";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;
const MODEL = process.env.MODEL || "gemini-2.5-flash";

app.use(express.json({ limit: "1mb" }));
app.use(cors({ origin: true }));
app.use(express.static("public"));

// Check for API key
if (!process.env.GEMINI_API_KEY) {
  console.error("Missing GEMINI_API_KEY in .env");
  process.exit(1);
}

// Initialize Gemini client
const ai = new GoogleGenAI({});

// POST /api/generate
app.post("/api/generate", async (req, res) => {
  try {
    const prompt = (req.body?.prompt || "").toString().trim();
    if (!prompt) {
      return res.status(400).json({ error: "Missing 'prompt' in request body." });
    }

    const response = await ai.models.generateContent({
      model: MODEL,
      contents: prompt,
    });

    const text = response.text || "";
    res.json({ text });
  } catch (err) {
    console.error(err);
    res.status(500).json({
      error: "Gemini request failed.",
      details: err?.message || String(err),
    });
  }
});

app.get("/health", (req, res) => res.json({ ok: true }));

// Start the server
app.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(`Model: ${MODEL}`);
});