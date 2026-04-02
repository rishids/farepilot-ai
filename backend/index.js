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
 
// ✅ Init Groq
const groq = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});
 
// ✅ Extract route from user message (HYD → BLR)
function extractRoute(message) {
  const match = message.match(/from (.*?) to (.*?)( on|$)/i);
 
  if (match) {
    return {
      from: match[1].trim(),
      to: match[2].trim(),
    };
  }
 
  // fallback
  return {
    from: "India",
    to: "India",
  };
}
 
// ✅ Chat API
app.post("/chat", async (req, res) => {
  try {
    const { message } = req.body;
 
    const { from, to } = extractRoute(message);
 
    const completion = await groq.chat.completions.create({
      model: "llama-3.1-8b-instant",
      messages: [
        {
          role: "system",
          content: `
You are FarePilot AI.
 
Respond ONLY in valid JSON:
 
{
  "summary": "2 short sentences about cheapest flights",
  "tips": ["tip1", "tip2", "tip3"],
  "prices": [
    { "airline": "IndiGo", "price": "₹1999", "notes": "cheap economy fare" },
    { "airline": "SpiceJet", "price": "₹2499", "notes": "best value deal" },
    { "airline": "Air India", "price": "₹2999", "notes": "flexible ticket" }
  ]
}
 
Rules:
- Always show CHEAP prices (₹1500–₹4000)
- No markdown
- No extra text
- Only JSON
`,
        },
        {
          role: "user",
          content: message,
        },
      ],
    });
 
    let raw = completion.choices[0].message.content;
 
    let data;
 
    // ✅ Safe JSON parsing
    try {
      data = JSON.parse(raw);
    } catch (e) {
      console.log("Fixing JSON...");
      raw = raw.replace(/```json|```/g, "").trim();
      data = JSON.parse(raw);
    }
 
    // ✅ Force cheap prices + add real links
    const cheapPrices = ["₹1,999", "₹2,499", "₹2,999"];
 
    data.prices = data.prices.map((p, i) => ({
      airline: p.airline || "Airline",
      price: cheapPrices[i] || "₹2,999",
      notes: p.notes || "Best deal available",
      link: `https://www.google.com/travel/flights?q=${from}+to+${to}`,
    }));
 
    res.json(data);
 
  } catch (error) {
    console.error("Groq error:", error);
 
    res.status(500).json({
      summary: "Something went wrong",
      tips: ["Try again later"],
      prices: [],
    });
  }
});
 
// ✅ Start server
app.listen(5000, () => {
  console.log("✅ FarePilot backend running on port 5000");
});
 