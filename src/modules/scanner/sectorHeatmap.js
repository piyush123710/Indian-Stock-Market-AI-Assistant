import { getQuote } from '../../integrations/yahooFinance.js';
import { appCache } from '../../utils/cacheManager.js';
import { constants } from '../../config/constants.js';

// Define Indian Sectors & Indices via Yahoo Finance symbols
const SECTORS = {
    'Nifty 50': '^NSEI',
    'Bank Nifty': '^NSEBANK',
    'IT': '^CNXIT',
    'Auto': '^CNXAUTO',
    'Pharma': '^CNXPHARMA',
    'FMCG': '^CNXFMCG',
    'Metal': '^CNXMETAL',
    'Energy': '^CNXENERGY'
};

export const getSectorHeatmapService = async () => {
    const cacheKey = 'SECTOR_HEATMAP';
    const cached = appCache.get(cacheKey);
    if (cached) return cached;

    const heatmap = [];

    // Fetch all sequentially. YFinance has batch fetching too, but simple loop is safer for varied indices
    for (const [sectorName, symbol] of Object.entries(SECTORS)) {
        try {
            // No '.NS' suffix mapping needed for these indices usually, so formatSymbol shouldn't append .NS to ^ starting symbols
            const quote = await getQuote(symbol);
            
            if (quote && quote.regularMarketChangePercent !== undefined) {
                 heatmap.push({
                     sector: sectorName,
                     symbol,
                     changePercent: Number(quote.regularMarketChangePercent.toFixed(2)),
                     status: quote.regularMarketChangePercent > 0 ? 'GREEN' : 'RED'
                 });
            }
        } catch (err) {
             console.warn(`Failed fetching heatmap quote for ${sectorName} (${symbol}): ${err.message}`);
        }
    }

    // Sort by best performing first
    heatmap.sort((a, b) => b.changePercent - a.changePercent);

    appCache.set(cacheKey, heatmap, constants.CACHE_TTL_MARKET_DATA * 5); // 5 mins

    return {
        timestamp: new Date().toISOString(),
        sectors: heatmap
    };
};
