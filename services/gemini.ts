import { GoogleGenAI, GenerateContentResponse } from "@google/genai";

const apiKey = process.env.API_KEY || '';

// Initialize the client
// Note: In a production app, ensure the key is handled securely.
const ai = new GoogleGenAI({ apiKey });

export const sendMessageToGemini = async (
  prompt: string,
  history: { role: string; parts: { text: string }[] }[] = []
): Promise<string> => {
  if (!apiKey) {
    return "API Key is missing. Please ensure process.env.API_KEY is set.";
  }

  try {
    const model = 'gemini-2.5-flash';
    
    // We construct a chat-like interaction using generateContent with system instructions context if needed,
    // or use the chat API. Here we use the Chat API for stateful conversations within a session.
    
    const chat = ai.chats.create({
      model: model,
      config: {
        systemInstruction: `You are a friendly, patient, and expert Technical Support Specialist. 
        Your goal is to help users diagnose why something isn't displaying on their computer (e.g., blank screen, video not playing, broken images, missing text).
        
        Guidelines:
        1. Ask clarifying questions if the problem is vague (e.g., "Is it a specific website or your whole screen?").
        2. Suggest common fixes step-by-step (e.g., check internet, disable ad-blockers, clear cache).
        3. Explain technical terms simply.
        4. Be empathetic. Tech issues are frustrating.
        5. Format your answers nicely with bullet points or numbered lists where appropriate.
        6. If the user asks "Do I need a plugin?", explain that modern web usually doesn't need Flash/Silverlight, but might need WebGL, JavaScript enabled, or specific codecs.
        
        Language: Respond in the same language as the user (mostly Chinese based on the prompt).`,
      },
      history: history.map(h => ({
        role: h.role,
        parts: h.parts
      }))
    });

    const result: GenerateContentResponse = await chat.sendMessage({ message: prompt });
    return result.text || "Sorry, I couldn't generate a response.";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "I encountered an error while trying to think of a solution. Please try again in a moment.";
  }
};
