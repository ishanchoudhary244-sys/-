import { GoogleGenerativeAI } from "@google/generative-ai";
import dotenv from "dotenv";
dotenv.config();

const API_KEY = process.env.VITE_GEMINI_API_KEY;
const genAI = new GoogleGenerativeAI(API_KEY);

async function testAI() {
  try {
    const model = genAI.getGenerativeModel({ model: "gemini-2.0-flash" });
    const result = await model.generateContent("Say hello!");
    const response = await result.response;
    console.log("Success! Response from Gemini 2.0 Flash:", response.text());
  } catch (error) {
    console.error("Test failed:", error);
  }
}

testAI();
