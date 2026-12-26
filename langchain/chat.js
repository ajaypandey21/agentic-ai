import { modelWithTools } from "./model.js";
import { toolsCall } from "./toolsCall.js";

const userMessage =
  process.argv[2] ?? "Whats the current Pound to INR exchange rate?";

const messages = [
  { role: "user", content: userMessage },
  { role: "system", content: "You are a helpful assistant." },
];

let result = await modelWithTools.invoke(messages);

while (result.tool_calls?.length) {
  console.log(
    "Tool Calls:",
    result.tool_calls.map(({ name, args }) => ({ name, args })),
  );
  const toolResults = await Promise.all(result.tool_calls.map(toolsCall));
  console.log("Tool Results:", ...toolResults.map(({ content }) => content));
  messages.push(result, ...toolResults);
  result = await modelWithTools.invoke(messages);
}

console.log(result.text);
