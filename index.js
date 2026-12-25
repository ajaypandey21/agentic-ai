const { answerQuestion } = require('./src/capyeats');

const defaultQuestion = 'How much does a paneer roll cost at CapyEats?';

async function main() {
  const question = process.argv.slice(2).join(' ').trim() || defaultQuestion;

  console.error('[Question]', question);
  const answer = await answerQuestion(question);
  console.log(answer || 'Gemini returned no text.');
}

main().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
