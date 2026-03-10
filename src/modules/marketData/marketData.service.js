import { getQuote, getHistorical } from '../../integrations/yahooFinance.js';
import { appCache } from '../../utils/cacheManager.js';
import { constants } from '../../config/constants.js';
import { logger } from '../../utils/logger.js';

export const fetchLivePrice = async (symbol) => {
    const cacheKey = `PRICE_${symbol}`;
    const cached = appCache.get(cacheKey);
    if (cached) return cached;

    try {
        const quote = await getQuote(symbol);
        
        if (!quote || !quote.regularMarketPrice) {
            throw new Error(`Could not fetch price for ${symbol}`);
        }

        const data = {
            symbol: quote.symbol,
            price: quote.regularMarketPrice,
            changePercent: quote.regularMarketChangePercent,
            volume: quote.regularMarketVolume,
            timestamp: new Date().toISOString()
        };

        appCache.set(cacheKey, data, constants.CACHE_TTL_MARKET_DATA);
        return data;
    } catch (err) {
        logger.error(`fetchLivePrice error: ${err.message}`);
        throw err;
    }
};

export const fetchHistoricalOHLC = async (symbol, daysBack = 30) => {
    const cacheKey = `OHLC_${symbol}_${daysBack}`;
    const cached = appCache.get(cacheKey);
    if (cached) return cached;

    try {
        const endDate = new Date();
        const startDate = new Date();
        startDate.setDate(endDate.getDate() - daysBack);

        const historical = await getHistorical(symbol, startDate, endDate, '1d');
        
        if (!historical || historical.length === 0) {
            throw new Error(`Could not fetch OHLC data for ${symbol}`);
        }

        appCache.set(cacheKey, historical, constants.CACHE_TTL_MARKET_DATA * 5); // 5 min
        return historical;
    } catch (err) {
        logger.error(`fetchHistoricalOHLC error: ${err.message}`);
        throw err;
    }
};
