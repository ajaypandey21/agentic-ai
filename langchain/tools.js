import { tool } from "@langchain/core/tools";
import { getTavilyApiKey } from "../env.js";
import { getMenu } from "../src/menu.js";
import { stockList } from "../src/stock.js";
import * as z from "zod";

export const menuTools = tool(() => getMenu(), {
  name: "getMenu",
  description: "Returns the menu of available items with their prices.",
  schema: z.object({}),
});

export const stockTools = tool(
  ({ itemId }) => {
    const stock = stockList();
    const items =
      itemId === undefined ? stock : stock.filter(({ id }) => id === itemId);
    return JSON.stringify(items);
  },
  {
    name: "getStock",
    description:
      "Returns stock and prices for an item by ID, or for all items when no ID is given.",
    schema: z.object({ itemId: z.number().optional() }),
  },
);

export const webSearchTools = tool(
  async ({ query }) => {
    const apiKey = getTavilyApiKey();
    if (!apiKey) {
      return "Web search is unavailable. Set TAVILY_API_KEY in the project .env file.";
    }

    try {
      const response = await fetch("https://api.tavily.com/search", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${apiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          query,
          search_depth: "basic",
          max_results: 5,
          include_published_date: true,
        }),
        signal: AbortSignal.timeout(10_000),
      });

      if (!response.ok) {
        return `Tavily web search failed (HTTP ${response.status}).`;
      }

      const { results } = await response.json();
      if (!results.length) {
        return "No web search results were found.";
      }

      return JSON.stringify(
        results.map(({ title, url, content, published_date }) => ({
          title,
          url,
          content,
          published_date,
        })),
      );
    } catch {
      return "Tavily web search failed before results could be retrieved.";
    }
  },
  {
    name: "webSearch",
    description: "Searches the web for current information and returns excerpts with source URLs.",
    schema: z.object({ query: z.string().trim().min(1) }),
  },
);
