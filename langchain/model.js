import { ChatGoogle } from "@langchain/google";
import { getGeminiApiKey } from "../env.js";

export const model = new ChatGoogle("gemini-3.1-flash-lite", {
  apiKey: getGeminiApiKey(),
  temperature: 0.7,
  maxOutputTokens: 1024,
});
