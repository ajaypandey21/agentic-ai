const { join } = require('node:path');
const dotenv = require('dotenv');

const { error } = dotenv.config({ path: join(__dirname, '.env'), quiet: true });
if (error && error.code !== 'ENOENT') throw error;

function getGeminiApiKey() {
  return process.env.GEMINI_API_KEY?.trim() || process.env.GOOGLE_API_KEY?.trim();
}

function getTavilyApiKey() {
  return process.env.TAVILY_API_KEY?.trim();
}

module.exports = { getGeminiApiKey, getTavilyApiKey };
