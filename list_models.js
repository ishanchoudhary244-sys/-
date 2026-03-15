import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
dotenv.config();

const API_KEY = process.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

async function listModels() {
  try {
    const list = await genAI.listModels();
    console.log("Available models:");
    list.models.forEach(model => {
      console.log(`- ${model.name} (Methods: ${model.supportedGenerationMethods.join(", ")})`);
    });
  } catch (error) {
    console.error("Error listing models:", error);
  }
}

listModels();
