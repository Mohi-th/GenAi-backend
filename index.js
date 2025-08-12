import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import { GoogleGenAI } from "@google/genai";

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json());

const ai = new GoogleGenAI({ apiKey: process.env.GOOGLE_API_KEY });

app.get("/get", (req, res) => {
  res.send("hello user");
});

app.post("/generate", async (req, res) => {
  try {
    const { prompt } = req.body;
    if (!prompt || typeof prompt !== "string") {
      return res.status(400).json({ error: "Prompt is required and must be a string" });
    }

    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: [prompt],
    });

    res.json({ text: response.text });
  } catch (error) {
    console.error("GenAI error:", error);
    res.status(500).json({ error: "Failed to generate content" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`GenAI backend listening on port ${PORT}`);
});
