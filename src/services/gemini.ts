import { GoogleGenAI } from "@google/genai";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY as string });

export interface Message {
  role: "user" | "model";
  content: string;
}

export async function sendMessage(history: Message[], message: string) {
  try {
    const chat = ai.chats.create({
      model: "gemini-3-flash-preview",
      config: {
        systemInstruction: "You are Lumina, a helpful, friendly, and concise AI assistant. You provide clear and thoughtful answers. Use markdown for lists or code if needed. Keep responses relatively short unless asked otherwise.",
      }
    });

    // Format history for the SDK
    const formattedHistory = history.map(msg => ({
      role: msg.role === 'user' ? 'user' : 'model',
      parts: [{ text: msg.content }]
    }));

    // If there's history, we could set it, but since we're using generateContent for simplicity in a simple chat, 
    // we can also just pass the whole thing. 
    // Actually, let's use the chat session properly.
    
    // The chat object doesn't have a way to inject history directly in create yet in this SDK version shown in examples, 
    // but we can send the context.
    
    // Let's use generateContent for simplicity as per the skill's simple examples if we want to manage history ourselves, 
    // OR use the chat session.
    
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: [
        ...formattedHistory,
        { role: 'user', parts: [{ text: message }] }
      ],
      config: {
        systemInstruction: "You are Lumina, a helpful, friendly, and concise AI assistant. You provide clear and thoughtful answers.",
      }
    });

    return response.text;
  } catch (error) {
    console.error("Gemini API Error:", error);
    throw error;
  }
}
