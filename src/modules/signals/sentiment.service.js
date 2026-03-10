import { fetchNewsForSymbol } from '../../integrations/newsApi.js';
import { appCache } from '../../utils/cacheManager.js';
import { constants } from '../../config/constants.js';

/**
 * Basic sentiment analysis based on keywords in news headlines
 */
export const analyzeNewsSentiment = async (symbol) => {
    const cacheKey = `SENTIMENT_${symbol}`;
    const cached = appCache.get(cacheKey);
    if (cached) return cached;

    const articles = await fetchNewsForSymbol(symbol, 3); // last 3 days
    
    if (articles.length === 0) {
        return { score: 50, signal: 'NEUTRAL', headlines: [] }; // Neutral if no news
    }

    // Very basic keyword heuristic for sentiment scoring
    const positiveWords = ['surge', 'gain', 'profit', 'growth', 'buy', 'upgrade', 'bullish', 'record', 'dividend', 'high', 'beat'];
    const negativeWords = ['plunge', 'loss', 'miss', 'drop', 'sell', 'downgrade', 'bearish', 'low', 'debt', 'crash', 'fraud', 'lawsuit'];

    let posCount = 0;
    let negCount = 0;
    
    const headlines = articles.map(a => a.title);

    headlines.forEach(title => {
        const lowerTitle = title.toLowerCase();
        
        positiveWords.forEach(word => {
            if (lowerTitle.includes(word)) posCount++;
        });
        
        negativeWords.forEach(word => {
            if (lowerTitle.includes(word)) negCount++;
        });
    });

    // Score from 0 to 100
    // Base 50
    let score = 50 + (posCount * 5) - (negCount * 5);
    
    if (score > 100) score = 100;
    if (score < 0) score = 0;

    let signal = 'NEUTRAL';
    if (score >= 70) signal = 'BULLISH';
    else if (score <= 30) signal = 'BEARISH';

    const result = { score, signal, posCount, negCount, headlines: headlines.slice(0, 5) };
    
    appCache.set(cacheKey, result, constants.CACHE_TTL_SENTIMENT);
    return result;
};
