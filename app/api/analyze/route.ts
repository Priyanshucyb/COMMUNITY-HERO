import { GoogleGenerativeAI } from "@google/generative-ai";
import { NextRequest, NextResponse } from "next/server";
import { CATEGORY_DEPARTMENT_MAP } from "@/lib/mock-data";

const CATEGORIES = Object.keys(CATEGORY_DEPARTMENT_MAP).join(", ");

const PROMPT = `You are an AI system for a civic issue reporting platform called Community Hero.
Analyze the uploaded image of a community/infrastructure problem and respond with ONLY a raw JSON object (no markdown fences, no preamble) with exactly these fields:

{
  "category": one of [${CATEGORIES}],
  "title": a concise professional complaint title (max 12 words),
  "description": a 2-3 sentence professional complaint description suitable for a government department, describing what is visible and the likely civic impact,
  "severity": one of ["low", "medium", "high"],
  "priority": one of ["Low", "Medium", "High", "Critical"]
}

Base severity/priority on visible risk to public safety, scale of impact, and urgency. Respond with ONLY the JSON object.`;

export async function POST(req: NextRequest) {
  try {
    const { imageBase64 } = await req.json();

    if (!imageBase64) {
      return NextResponse.json({ error: "No image provided" }, { status: 400 });
    }

    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      return NextResponse.json(
        { error: "GEMINI_API_KEY not configured" },
        { status: 500 }
      );
    }

    const base64Data = imageBase64.includes(",")
      ? imageBase64.split(",")[1]
      : imageBase64;
    const mimeMatch = imageBase64.match(/data:(image\/\w+);base64/);
    const mimeType = mimeMatch ? mimeMatch[1] : "image/jpeg";

    const genAI = new GoogleGenerativeAI(apiKey);
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });

    const result = await model.generateContent([
      PROMPT,
      { inlineData: { data: base64Data, mimeType } },
    ]);

    const text = result.response.text();
    const cleaned = text.replace(/```json|```/g, "").trim();
    const parsed = JSON.parse(cleaned);

    const department =
      CATEGORY_DEPARTMENT_MAP[parsed.category] ?? "Urban Infrastructure Cell";

    return NextResponse.json({
      category: parsed.category,
      title: parsed.title,
      description: parsed.description,
      severity: parsed.severity,
      department,
      priority: parsed.priority,
    });
  } catch (err) {
    console.error("Gemini analyze error:", err);
    return NextResponse.json(
      { error: "Analysis failed" },
      { status: 500 }
    );
  }
}
