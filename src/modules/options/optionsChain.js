import { getOptions } from '../../integrations/yahooFinance.js';
import { appCache } from '../../utils/cacheManager.js';
import { constants } from '../../config/constants.js';
import { logger } from '../../utils/logger.js';

export const fetchOptionsChain = async (symbol, targetExpiry = null) => {
    const cacheKey = `OPTIONS_${symbol}_${targetExpiry || 'ALL'}`;
    const cached = appCache.get(cacheKey);
    if (cached) return cached;

    try {
        const optionsData = await getOptions(symbol);
        
        if (!optionsData || !optionsData.options || optionsData.options.length === 0) {
            throw new Error(`No options data found for ${symbol}`);
        }

        const expiries = optionsData.expirationDates.map(d => d.toISOString().split('T')[0]);
        
        let targetData = targetExpiry 
            ? optionsData.options.find(o => o.expirationDate.toISOString().split('T')[0] === targetExpiry)
            : optionsData.options[0]; // Default to nearest expiry

        if (!targetData) {
            targetData = optionsData.options[0]; // Fallback to near
            logger.warn(`Requested expiry ${targetExpiry} not found, using nearest string: ${expiries[0]}`);
        }

        // Format and clean up the response
        const strikes = targetData.strikes;
        const calls = targetData.calls.map(formatContract);
        const puts = targetData.puts.map(formatContract);

        const result = {
            symbol: optionsData.quote.symbol,
            underlyingPrice: optionsData.quote.regularMarketPrice,
            expiryDate: targetData.expirationDate.toISOString().split('T')[0],
            availableExpiries: expiries,
            strikes,
            calls,
            puts
        };

        appCache.set(cacheKey, result, constants.CACHE_TTL_OPTIONS);
        return result;
    } catch (err) {
        logger.error(`fetchOptionsChain error: ${err.message}`);
        throw err;
    }
};

const formatContract = (contract) => ({
    contractSymbol: contract.contractSymbol,
    strike: contract.strike,
    lastPrice: contract.lastPrice,
    bid: contract.bid,
    ask: contract.ask,
    change: contract.change,
    percentChange: contract.percentChange,
    volume: contract.volume || 0,
    openInterest: contract.openInterest || 0,
    impliedVolatility: contract.impliedVolatility,
    inTheMoney: contract.inTheMoney
});
