import express from "express";
import cors from "cors";
import dotenv from "dotenv";
import path from "path";
import Groq from "groq-sdk";

dotenv.config({
  path: path.resolve("./.env"),
});


const app = express();
app.use(cors());
app.use(express.json());

// ✅ Init Groq client
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

// ✅ Helper: clean output text
function polishText(text) {
  return text
    .replace(/\*\*/g, "")
    .replace(/\*/g, "")
    .replace(/["']/g, "")
    .replace(/\n?\d+\.\s*/g, "")
    .replace(/[:•\-–—]/g, "")
    .replace(/\s{2,}/g, " ")
    .trim();
}

// ✅ Chat route
app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;

   const completion = await groq.chat.completions.create({
  model: "llama-3.1-8b-instant",
  messages: [
    {
      role: "system",
      content: `
You are FarePilot AI. Use past messages as context.

Respond ONLY in valid JSON following this structure:

{
  "summary": "2 or 3 short sentences summary",
  "tips": ["tip one", "tip two", "tip three"],
  "prices": [
    { "airline": "Airline name", "price": "₹xxxx", "notes": "short note" }
  ]
}

Rules:
- No markdown
- No extra text
- Only valid JSON
`
    },
    {
      role: "user",
      content: message,
    }
  ],
});

const raw = completion.choices[0].message.content;
const data = JSON.parse(raw);

res.json(data);

  } catch (error) {
    console.error("Groq error:", error);
    res.status(500).json({ answer: "Server error. Please try again." });
  }
});

// ✅ Start server
app.listen(5000, () => {
  console.log("✅ Backend running on port 5000");
});