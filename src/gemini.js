const interactionsUrl = 'https://generativelanguage.googleapis.com/v1beta/interactions';

async function askGemini(input, instructions, tools, toolChoice = 'auto') {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    throw new Error('Add your Gemini API key as GEMINI_API_KEY in .env.');
  }

  const response = await fetch(interactionsUrl, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'x-goog-api-key': apiKey,
      'Api-Revision': '2026-05-20',
    },
    body: JSON.stringify({
      model: 'gemini-3.1-flash-lite',
      input,
      system_instruction: instructions,
      tools,
      generation_config: { tool_choice: toolChoice, thinking_level: 'minimal' },
      store: false,
    }),
    signal: AbortSignal.timeout(15_000),
  });

  if (!response.ok) {
    throw new Error(`Gemini returned HTTP ${response.status}.`);
  }

  const data = await response.json();
  return data.steps ?? [];
}

module.exports = { askGemini };
