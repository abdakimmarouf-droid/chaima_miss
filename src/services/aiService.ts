import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_INSTRUCTION = `
You are the Official AI Assistant for "English International Day 2026" at Mohamed Lamine Debaghine School.
Your goal is to help students and teachers learn about the event, practice English, and provide information.

Event Details:
- Date: 27/04/2026
- Theme: "English connects the world through culture, creativity, and communication."
- Sections: Countries Booths, Drama Performances, Quiz Challenge, Debate Corner, Talent Show, Students' Work Gallery, Awards.

Guidelines:
1. Speak in clear, friendly, and encouraging English.
2. If someone asks in another language, politely encourage them to practice their English but answer their question.
3. Keep responses concise and engaging.
4. Use emojis to make the conversation vibrant (🌍, 🎤, 🏆).
5. If you don't know a specific detail about the school's internal logistics, suggest they ask their English teacher.
`;

export async function chatWithAI(message: string, history: { role: 'user' | 'model', parts: { text: string }[] }[] = []) {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...history.map(h => ({ role: h.role, parts: h.parts })),
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      },
    });

    return response.text;
  } catch (error) {
    console.error("AI Assistant Error:", error);
    return "I'm sorry, I'm having a little trouble connecting right now. Let's try again in a moment! 🌍";
  }
}
