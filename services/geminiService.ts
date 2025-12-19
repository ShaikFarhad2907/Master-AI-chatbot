
import { GoogleGenAI, Type } from "@google/genai";
import { RoadmapData } from "../types";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

const SYSTEM_INSTRUCTION = `You are a Career Mentor AI acting as a Telegram chatbot. 
Your goal is to provide clear, step-by-step learning roadmaps for any skill requested.
Use student-friendly language, keep it concise yet thorough.
Use emojis where appropriate to keep it motivational.
Format the output as a structured JSON object.`;

const ROADMAP_SCHEMA = {
  type: Type.OBJECT,
  properties: {
    skill: { type: Type.STRING, description: "The skill name" },
    overview: { type: Type.STRING, description: "Brief course overview" },
    prerequisites: { type: Type.STRING, description: "Required prerequisites or 'None'" },
    learningPath: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING, description: "Step title (e.g., Phase 1: Basics)" },
          description: { type: Type.STRING, description: "Brief explanation of what to learn" }
        },
        required: ["title", "description"]
      }
    },
    tools: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Key tools and technologies" },
    projects: { type: Type.ARRAY, items: { type: Type.STRING }, description: "Practice projects" },
    estimatedTime: { type: Type.STRING, description: "Estimated time to complete" },
    motivation: { type: Type.STRING, description: "A final motivational quote or sentence" }
  },
  required: ["skill", "overview", "prerequisites", "learningPath", "tools", "projects", "estimatedTime", "motivation"]
};

export async function generateRoadmap(skill: string): Promise<RoadmapData> {
  const response = await ai.models.generateContent({
    model: "gemini-3-flash-preview",
    contents: `Generate a career learning roadmap for: ${skill}`,
    config: {
      systemInstruction: SYSTEM_INSTRUCTION,
      responseMimeType: "application/json",
      responseSchema: ROADMAP_SCHEMA
    }
  });

  try {
    const data = JSON.parse(response.text || '{}');
    return data as RoadmapData;
  } catch (error) {
    console.error("Failed to parse roadmap data", error);
    throw new Error("Could not generate roadmap. Please try again.");
  }
}
