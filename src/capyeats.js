const { askGemini } = require('./gemini');
const { getMenu } = require('./menu');

const tools = [
  {
    type: 'function',
    name: 'getMenu',
    description: 'Gets the CapyEats menu with available items, descriptions, and prices in Indian rupees.',
    parameters: { type: 'object', properties: {} },
  },
  { type: 'google_search' },
];

const instructions = [
  'Answer briefly.',
  'Use getMenu when a question depends on CapyEats menu items, availability, or prices.',
  'If the menu does not list an item or its price, say so without guessing.',
  'Use Google Search for public information that needs to be current or verified.',
  'For general knowledge questions that need neither tool, answer directly.',
].join(' ');

function getSearchSuggestionLinks(steps) {
  const suggestions = steps
    .filter((step) => step.type === 'google_search_result')
    .flatMap((step) => step.result ?? [])
    .map((result) => result.search_suggestions ?? '')
    .join('\n');

  const links = suggestions.matchAll(/\bhref=["'](https:\/\/[^"']+)["']/gi);
  return Array.from(links, ([, url]) => url.replaceAll('&amp;', '&'));
}

async function answerQuestion(question) {
  const input = [{ type: 'user_input', content: [{ type: 'text', text: question }] }];

  console.error('[Gemini] Sending the question with getMenu and Google Search available.');
  const firstSteps = await askGemini(input, instructions, tools);
  const usedSearch = firstSteps.some((step) => (
    step.type === 'google_search_call' || step.type === 'google_search_result'
  ));
  const calls = firstSteps.filter((step) => step.type === 'function_call');
  let answerSteps = firstSteps;

  if (usedSearch) {
    console.error('[Tool] Gemini used Google Search.');
  }

  if (calls.length > 0) {
    const unknownTool = calls.find((call) => call.name !== 'getMenu');
    if (unknownTool) {
      throw new Error(`Gemini requested an unknown tool (${unknownTool.name}).`);
    }

    const menu = getMenu();
    console.error(`[Tool] Ran getMenu() at Gemini's request and found ${menu.length} items.`);
    const results = calls.map((call) => ({
      type: 'function_result',
      name: call.name,
      call_id: call.id,
      result: [{ type: 'text', text: JSON.stringify(menu) }],
    }));

    // Include Gemini's original steps so it can match the menu to its tool call.
    console.error('[Gemini] Sending the menu for the final answer.');
    answerSteps = await askGemini([...input, ...firstSteps, ...results], instructions, tools, 'none');
  } else if (!usedSearch) {
    console.error('[Gemini] Answered directly.');
  }

  const textParts = answerSteps
    .filter((step) => step.type === 'model_output')
    .flatMap((step) => step.content ?? [])
    .filter((part) => part.type === 'text');
  const answer = textParts.map((part) => part.text).join('');
  const sources = new Set(textParts
    .flatMap((part) => part.annotations ?? [])
    .filter((annotation) => annotation.type === 'url_citation' && annotation.url)
    .map((annotation) => annotation.url));
  const suggestions = new Set(getSearchSuggestionLinks(firstSteps));

  const output = [answer];
  if (sources.size > 0) {
    output.push(`Sources\n${[...sources].join('\n')}`);
  }
  if (suggestions.size > 0) {
    output.push(`Suggested Google searches\n${[...suggestions].join('\n')}`);
  }
  return output.join('\n\n');
}

module.exports = { answerQuestion };
