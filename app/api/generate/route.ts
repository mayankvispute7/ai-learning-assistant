import { NextResponse } from "next/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

// Initialize AI safely
const apiKey = process.env.GEMINI_API_KEY || "";
const genAI = new GoogleGenerativeAI(apiKey);

export async function POST(req: Request) {
  try {
    const { topic, grade } = await req.json();

    if (!topic || !grade) {
      return NextResponse.json({ error: "Topic and grade are required." }, { status: 400 });
    }

    if (!apiKey) {
      return NextResponse.json({ error: "API key is missing! Add it to .env.local and restart." }, { status: 500 });
    }

    // 🔥 THE FIX: Using the newest active free-tier model alias to prevent the 404 error
    const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });

    // Stronger prompt to force JSON
    const prompt = `
      You are an expert tutor. Topic: ${topic}. Audience: Grade ${grade}.
      Provide a response ONLY in valid JSON format. No markdown, no introductions.
      
      {
        "summary": "A simple 3-sentence explanation for a grade ${grade} student.",
        "keyPoints": ["Point 1", "Point 2", "Point 3"],
        "quiz": [
          {
            "question": "Question 1 text?",
            "options": ["A", "B", "C", "D"],
            "answer": "A"
          },
          {
            "question": "Question 2 text?",
            "options": ["A", "B", "C", "D"],
            "answer": "B"
          },
          {
            "question": "Question 3 text?",
            "options": ["A", "B", "C", "D"],
            "answer": "C"
          }
        ]
      }
    `;

    const result = await model.generateContent(prompt);
    let responseText = result.response.text();
    
    // BULLETPROOF JSON EXTRACTOR
    responseText = responseText.replace(/```json/gi, "").replace(/```/g, "").trim();
    const startIndex = responseText.indexOf('{');
    const endIndex = responseText.lastIndexOf('}');

    if (startIndex === -1 || endIndex === -1) {
      console.error("Raw AI Output:", responseText);
      throw new Error("AI did not generate a valid JSON object.");
    }

    const cleanJsonString = responseText.substring(startIndex, endIndex + 1);
    const aiData = JSON.parse(cleanJsonString);

    return NextResponse.json(aiData);

  } catch (error: any) {
    console.error("🔥 ACTUAL BACKEND ERROR:", error.message || error);
    return NextResponse.json(
      { error: "Failed to process AI data. Check VS Code terminal for details." }, 
      { status: 500 }
    );
  }
}