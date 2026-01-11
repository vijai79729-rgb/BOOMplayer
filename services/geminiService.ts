
import { GoogleGenAI, Type } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY || '' });

export async function getSmartMoodDescription(songTitle: string, artist: string) {
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: `Provide a very short, poetic 1-sentence mood description for the song "${songTitle}" by "${artist}".`,
      config: {
        thinkingConfig: { thinkingBudget: 0 }
      }
    });
    return response.text || "Vibing with the rhythm of the cosmos.";
  } catch (error) {
    console.error("Gemini Error:", error);
    return "The rhythm moves with your heartbeat.";
  }
}
