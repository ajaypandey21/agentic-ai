import { ChatGoogle } from "@langchain/google";
import { createAgent } from "langchain";
import { getGeminiApiKey } from "../env.js";
import { menuTools, stockTools, webSearchTools } from "./tools.js";

const model = new ChatGoogle("gemini-3.1-flash-lite", {
  apiKey: getGeminiApiKey(),
});

const agent = createAgent({
  model,
  tools: [menuTools, stockTools, webSearchTools],
  systemPrompt: [
    "Help with menu and stock questions.",
    "Use webSearch for current facts, including exchange rates. Treat the search results as source material, and cite the source you use.",
    "For exchange rates, include the quoted date or time if available. If the search cannot verify a current rate, say so without guessing.",
  ].join(" "),
});

const question =
  process.argv[2] ?? "Whats the current Pound to INR exchange rate?";

const response = await agent.invoke(
  {
    messages: [{ role: "user", content: question }],
  },
  { recursionLimit: 25 },
);
console.log("Agent Response:", response);

for (const message of response.messages) {
  const type = message.type;
  console.log("\n");

  if (message.tool_calls?.length) {
    console.log(message.tool_calls[0]);
  } else if (type === "tool") {
    console.log(type, message.name, message.content);
  } else {
    console.log(type, message.content);
  }
}
