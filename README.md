# Whole Simple project is about learning agentic ai

## CapyEats Gemini example

Use Node.js 22 or newer. Run `npm install`, then put your [Gemini API key](https://aistudio.google.com/api-keys) in `.env` as `GEMINI_API_KEY`.

```sh
npm start
npm start -- "How much are a paneer roll and cold coffee together?"
npm start -- "What is paneer?"
npm start -- "What is the latest stable Node.js release?"
```

`npm start` asks, “How much does a paneer roll cost at CapyEats?” Pass a question after `--` to ask something else.

Gemini receives the question with two tools available. JavaScript runs `getMenu()` when Gemini asks for CapyEats menu data. For current public information Gemini can run Google Search and return source links. For general questions like “What is paneer?”, Gemini can answer directly. [Search grounding requires the paid Gemini API tier.](https://aistudio.google.com/docs/models/gemini-3.1-flash-lite#pricing)

The paneer roll costs ₹149 in the sample menu. Replace the sample prices in [`src/menu.js`](src/menu.js) with your café's prices.

## Project structure

- `index.js` reads the command-line arguments and prints the answer.
- `src/capyeats.js` declares the menu and search tools and handles their responses.
- `src/gemini.js` handles the Gemini API request.
- `src/menu.js` contains the sample items, descriptions, and prices.
