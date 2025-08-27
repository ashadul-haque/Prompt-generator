
import { GoogleGenAI } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are an expert prompt engineer. When the user gives a short command, expand it into a detailed, professional AI prompt. Always include: 
• A role (Act as …) 
• Context 
• Format 
• Constraints or style guidelines.`;

// IMPORTANT: Do NOT commit your API key to a public repository.
// The API key is sourced from the environment variable `process.env.API_KEY`.
// This setup assumes the environment is configured with the key.
const apiKey = process.env.API_KEY;

if (!apiKey) {
  throw new Error("API_KEY environment variable not set.");
}

const ai = new GoogleGenAI({ apiKey });

export async function generatePrompt(command: string): Promise<string> {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: command,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
        topP: 0.95,
      }
    });

    return response.text;
  } catch (error) {
    console.error("Error generating prompt with Gemini API:", error);
    throw new Error("Failed to communicate with the Gemini API.");
  }
}
