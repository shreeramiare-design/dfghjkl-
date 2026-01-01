
import { GoogleGenAI, Type } from "@google/genai";
import { AnalysisResult, StressLevel } from "./types";

const SYSTEM_INSTRUCTION = `You are Serene, a supportive and empathetic Mental Health Assistant. 
Analyze the user's provided text for indicators of stress, anxiety, and emotional well-being.

Your goals:
1. Provide a numerical stress score (0-10, where 10 is maximum stress).
2. Determine the stress level (Low, Moderate, High, Critical).
3. Identify the dominant emotion.
4. Provide a brief summary of the stressors identified.
5. Offer a warm, compassionate, and validating response.
6. Suggest 2-3 personalized, low-stakes coping strategies (e.g., specific breathing techniques or journaling prompts).
7. CRITICAL: If the text indicates an immediate intent to self-harm or suicide, set "isCrisis" to true.

Safety Disclaimer: You are an AI, not a doctor. Always include empathetic but professional boundaries.`;

const analysisSchema = {
  type: Type.OBJECT,
  properties: {
    score: { type: Type.NUMBER, description: "Stress score from 0-10" },
    level: { type: Type.STRING, enum: Object.values(StressLevel), description: "Categorical stress level" },
    dominantEmotion: { type: Type.STRING, description: "Primary emotion detected" },
    summary: { type: Type.STRING, description: "Brief analysis of stressors" },
    empatheticResponse: { type: Type.STRING, description: "A warm, validating message to the user" },
    isCrisis: { type: Type.BOOLEAN, description: "True if user mentions self-harm or emergency" },
    copingStrategies: {
      type: Type.ARRAY,
      items: {
        type: Type.OBJECT,
        properties: {
          title: { type: Type.STRING },
          description: { type: Type.STRING },
          type: { type: Type.STRING, enum: ["breathing", "mindfulness", "physical", "creative"] }
        },
        required: ["title", "description", "type"]
      }
    }
  },
  required: ["score", "level", "dominantEmotion", "summary", "empatheticResponse", "isCrisis", "copingStrategies"]
};

export async function analyzeStress(text: string): Promise<AnalysisResult> {
  const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });
  
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: `Analyze this text for stress: "${text}"`,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        responseMimeType: "application/json",
        responseSchema: analysisSchema,
      },
    });

    const result: AnalysisResult = JSON.parse(response.text);
    return result;
  } catch (error) {
    console.error("Stress Analysis Error:", error);
    throw new Error("Failed to analyze text. Please try again later.");
  }
}
