import { GoogleGenAI } from "@google/genai";

// Fix: Selected gemini-3-pro-preview for complex technical development advice
export const getDevEfficiencyTip = async (prompt: string): Promise<string> => {
  try {
    // Fix: Initializing GoogleGenAI with import.meta.env.VITE_GEMINI_API_KEY
    const ai = new GoogleGenAI({ apiKey: import.meta.env.VITE_GEMINI_API_KEY });
    const response = await ai.models.generateContent({
      model: 'gemini-1.5-flash',
      contents: `You are an expert full-stack developer and productivity coach. 
      The user is asking about: "${prompt}". 
      Provide a concise, high-impact piece of advice on how to use AI (like Gemini, GitHub Copilot, or v0) 
      to speed up this specific development task. Include one actionable code structure or workflow step.
      Keep the response under 150 words.`,
      config: {
        temperature: 0.7,
        topP: 0.9,
      }
    });

    // Fix: Accessing .text property directly (it is a property, not a method)
    return response.text || "No response generated.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Sorry, I encountered an error while thinking. Try again!";
  }
};