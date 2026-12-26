import { tool } from "@langchain/core/tools";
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
    description: "Returns stock and prices for an item by ID, or for all items when no ID is given.",
    schema: z.object({ itemId: z.number().optional() }),
  },
);
