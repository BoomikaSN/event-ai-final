
import express from "express";
import cors from "cors";
import multer from "multer";
import dotenv from "dotenv";
import { GoogleGenerativeAI } from "@google/generative-ai";
import fs from "fs";
import authRoutes from "./authRoutes.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 8000;

// Middleware
app.use(cors());
app.use(express.json());

// Auth routes (/auth/signup, /auth/login)
app.use("/auth", authRoutes);

// Setup file upload (store in memory for quick processing)
const upload = multer({ storage: multer.memoryStorage() });

// Initialize Gemini
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
// Using "gemini-2.5-flash" because it's fast and handles documents well
const model = genAI.getGenerativeModel({ model: "gemini-2.5-flash" });

// Helper to convert buffer to GenerativePart
function fileToGenerativePart(buffer, mimeType) {
    return {
        inlineData: {
            data: buffer.toString("base64"),
            mimeType,
        },
    };
}

/**
 * POST /analyze
 * Analyzes specialized medical reports
 */
app.post("/analyze", upload.single("file"), async (req, res) => {
    try {
        if (!req.file) {
            return res.status(400).json({ error: "No file uploaded" });
        }

        if (!process.env.GEMINI_API_KEY) {
            return res.status(500).json({
                error: "Server configuration error: Missing GEMINI_API_KEY in .env file."
            });
        }

        const filePart = fileToGenerativePart(req.file.buffer, req.file.mimetype);

        const language = req.body.language || "English";

        // This prompt ensures the AI returns ONLY valid JSON in the specific structure our frontend expects
        const prompt = `
      You are a friendly doctor explaining a medical report to a patient who has no medical knowledge.
      
      Your Goal: Convert this medical report into VERY SIMPLE, everyday language that a 10-year-old can understand.
      
      IMPORTANT: The output MUST be in **${language}** language.
      
      Guidelines:
      - AVOID medical jargon (e.g., instead of "Hyperlipidemia", say "High fat in blood").
      - Use ANALOGIES (e.g., "White blood cells are your body's soldiers fighting germs").
      - Be reassuring and clear about what to do next.
      
      Convert the data into a JSON structure strictly following this format. Do not include markdown code blocks, just the raw JSON string.

      Required JSON Structure:
      {
        "summary": "A very simple story about their health. Example: 'Your heart engine is running a bit fast, but your fuel levels are good.'",
        "overall_note": "A clear, simple action step. Example: 'Eat more green vegetables and walk 15 minutes a day.'",
        "tests": [
          {
            "name": "Name of the test (e.g., Hemoglobin)",
            "value": "The value (e.g., 14.2)",
            "range": "The normal range",
            "meaning": "A super simple explanation using an analogy. Example: 'This is the iron in your blood that gives you energy.'",
            "status": "normal" | "abnormal" | "caution",
            "severity": "low" | "medium" | "high" 
          }
        ]
      }

      Rules:
      1. If a value is within the range, status is "normal", severity "low".
      2. If a value is slightly outside, status "caution", severity "medium".
      3. If a value is significantly outside, status "abnormal", severity "high".
      4. If documents are not identifying medical reports, return: {"error": "I can only read medical reports."}
    `;

        console.log("Analyzing file:", req.file.originalname);

        // Generate content
        const result = await model.generateContent([prompt, filePart]);
        const response = await result.response;
        const text = response.text();

        console.log("AI Response received.");

        // Simple cleanup to ensure we get just the JSON
        const jsonString = text.replace(/```json/g, "").replace(/```/g, "").trim();

        // Parse to verify it is valid JSON before sending
        const data = JSON.parse(jsonString);

        res.json(data);
    } catch (error) {
        console.error("Error analyzing report:", error);
        res.status(500).json({
            error: "Failed to analyze report.",
            details: error.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`AI Server running on port ${PORT}`);
});
