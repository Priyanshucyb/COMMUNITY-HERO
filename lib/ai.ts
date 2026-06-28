import { AIAnalysisResult, Category } from "./types";
import { CATEGORY_DEPARTMENT_MAP } from "./mock-data";

const MOCK_RESULTS: AIAnalysisResult[] = [
  {
    category: "Pothole",
    title: "Pothole on road surface posing vehicle hazard",
    description:
      "AI analysis detected a significant pothole disrupting the road surface. The damage shows exposed aggregate and sharp edges, indicating risk to two-wheelers and vehicle tires. Recommend prompt patch repair before monsoon widens the cavity.",
    severity: "high",
    department: CATEGORY_DEPARTMENT_MAP["Pothole"],
    priority: "High",
  },
  {
    category: "Garbage Dumping",
    title: "Unmanaged waste accumulation at public site",
    description:
      "AI analysis identified an accumulation of mixed waste at a publicly accessible site. Decomposing organic matter is visible, suggesting the pile has been unattended for several days and poses a sanitation and odor risk to nearby residents.",
    severity: "medium",
    department: CATEGORY_DEPARTMENT_MAP["Garbage Dumping"],
    priority: "Medium",
  },
  {
    category: "Broken Streetlight",
    title: "Non-functional streetlight reducing night visibility",
    description:
      "AI analysis detected a streetlight in a damaged or non-functional state. The affected stretch likely has reduced visibility after dark, which can increase risk of accidents and reduce perceived safety for pedestrians.",
    severity: "medium",
    department: CATEGORY_DEPARTMENT_MAP["Broken Streetlight"],
    priority: "Medium",
  },
];

export function getMockAnalysis(): AIAnalysisResult {
  return MOCK_RESULTS[Math.floor(Math.random() * MOCK_RESULTS.length)];
}

export async function analyzeComplaintImage(
  imageBase64: string
): Promise<AIAnalysisResult> {
  try {
    const res = await fetch("/api/analyze", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ imageBase64 }),
    });

    if (!res.ok) throw new Error("Analyze API failed");
    const data = await res.json();
    return data as AIAnalysisResult;
  } catch {
    // Graceful fallback: demo must never break if the Gemini key is
    // missing, rate-limited, or the network call fails on stage.
    await new Promise((r) => setTimeout(r, 1200));
    return getMockAnalysis();
  }
}

export function getDepartmentForCategory(category: Category): string {
  return CATEGORY_DEPARTMENT_MAP[category] ?? "Urban Infrastructure Cell";
}
