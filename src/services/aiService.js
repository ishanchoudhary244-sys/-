import { GoogleGenerativeAI } from "@google/generative-ai";

const API_KEY = import.meta.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

export const getChatResponse = async (history) => {
  if (!API_KEY || API_KEY === "YOUR_API_KEY_HERE") {
    return "API Key missing! Please add your Gemini API key to the .env file to enable the chatbot.";
  }

  try {
    const model = genAI.getGenerativeModel({ model: "gemini-flash-latest" });
    
    // Format history for Gemini: First message MUST be 'user'
    const formattedHistory = history.slice(0, -1).map(msg => ({
      role: msg.role === 'bot' ? 'model' : 'user',
      parts: [{ text: msg.text }],
    }));

    // If first message is 'model', Gemini will throw an error. 
    // We remove any leading model messages.
    while (formattedHistory.length > 0 && formattedHistory[0].role === 'model') {
      formattedHistory.shift();
    }

    const chat = model.startChat({
      history: formattedHistory,
      generationConfig: {
        maxOutputTokens: 500,
      },
    });


    const lastMessage = history[history.length - 1].text;
    const result = await chat.sendMessage(lastMessage);
    const response = await result.response;
    return response.text();
  } catch (error) {
    console.error("Gemini API Error details:", error);
    return `Error: ${error.message || "Unknown error"}. Please check your API key validity and network connection.`;
  }
};

