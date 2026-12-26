import { ChatGoogle } from "@langchain/google";
import { getGeminiApiKey } from "../env.js";
import { menuTools, stockTools } from "./tools.js";

const model = new ChatGoogle("gemini-3.1-flash-lite", {
  apiKey: getGeminiApiKey(),
  temperature: 0.7,
  maxOutputTokens: 1024,
});

export const modelWithTools = model.bindTools([menuTools, stockTools]);
