import { model } from "./model.js";

const userMessage =
  process.argv[2] ?? "Whats the current Pound to INR exchange rate?";

const messages = [
  { role: "user", content: userMessage },
  { role: "system", content: "You are a helpful assistant." },
];

const result = await model.invoke(messages);
console.log(result);
