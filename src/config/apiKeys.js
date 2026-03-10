import { env } from './env.js';

export const apiKeys = {
  newsApi: env.NEWS_API_KEY,
  alphaVantage: env.ALPHA_VANTAGE_API_KEY,
};

// Check if critical keys are missing, but don't crash immediately so MCP can still start
if (!apiKeys.newsApi) {
  console.warn('WARN: NEWS_API_KEY is not set in .env. Sentiment analysis will fail.');
}

if (!apiKeys.alphaVantage) {
  console.warn('WARN: ALPHA_VANTAGE_API_KEY is not set in .env. Some macro data may fail.');
}
