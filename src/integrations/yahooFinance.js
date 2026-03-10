import yahooFinance from 'yahoo-finance2';
import { logger } from '../utils/logger.js';
import { formatSymbol } from '../utils/helpers.js';

export const yfClient = yahooFinance;

/**
 * Fetch live or delayed quote
 */
export const getQuote = async (symbol) => {
    try {
        const formatted = formatSymbol(symbol);
        const quote = await yahooFinance.quote(formatted);
        return quote;
    } catch (error) {
        logger.error(`Yahoo Finance getQuote error for ${symbol}: ${error.message}`);
        throw error;
    }
};

/**
 * Fetch historical data (OHLCV)
 */
export const getHistorical = async (symbol, period1, period2, interval = '1d') => {
    try {
        const queryOptions = { period1, period2, interval };
        const result = await yahooFinance.historical(formatSymbol(symbol), queryOptions);
        return result;
    } catch (error) {
        logger.error(`Yahoo Finance getHistorical error for ${symbol}: ${error.message}`);
        throw error;
    }
};

/**
 * Fetch options chain
 */
export const getOptions = async (symbol) => {
    try {
        const result = await yahooFinance.options(formatSymbol(symbol));
        return result;
    } catch (error) {
        logger.error(`Yahoo Finance getOptions error for ${symbol}: ${error.message}`);
        throw error;
    }
};
