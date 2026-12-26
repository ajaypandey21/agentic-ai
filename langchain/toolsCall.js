import { menuTools, stockTools } from "./tools.js";

const toolsByName = new Map(
  [menuTools, stockTools].map((tool) => [tool.name, tool]),
);

export const toolsCall = async (call) => {
  const tool = toolsByName.get(call.name);
  if (!tool) {
    throw new Error(`Unknown tool: ${call.name}`);
  }

  return tool.invoke(call);
};
