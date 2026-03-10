import { fetchLivePrice } from '../marketData/marketData.service.js';
import { generateSignalService } from '../signals/signal.service.js';
import { calculateRSI } from '../signals/indicators.js';
import { getHistoricalDataController } from '../marketData/marketData.controller.js';
import { logger } from '../../utils/logger.js';

// Pre-defined sector lists for scanning
const NSE_NIFTY50 = [
  'RELIANCE', 'TCS', 'HDFCBANK', 'ICICIBANK', 'INFY', 
  'ITC', 'SBIN', 'LART', 'BAJFINANCE', 'BHARTIARTL'
  // Simplified list for demo purposes to avoid hitting rate limits too hard
];

export const scanMarketService = async (filterCriteria) => {
    // filterCriteria e.g.: { rsiBelow: 30, signal: 'BUY' }
    
    const results = [];
    const symbolsToScan = filterCriteria.symbols || NSE_NIFTY50;

    for (const symbol of symbolsToScan) {
        try {
            let match = true;
            let metadata = {};

            if (filterCriteria.rsiBelow || filterCriteria.rsiAbove) {
                const ohlc = await getHistoricalDataController(symbol, 40);
                const closes = ohlc.map(d => d.close);
                const rsi = calculateRSI(closes);
                
                metadata.rsi = Number(rsi.toFixed(2));

                if (filterCriteria.rsiBelow && rsi >= filterCriteria.rsiBelow) match = false;
                if (filterCriteria.rsiAbove && rsi <= filterCriteria.rsiAbove) match = false;
            }

            if (match && filterCriteria.signal) {
                const sigData = await generateSignalService(symbol);
                metadata.signal = sigData.signal;
                metadata.confidence = sigData.confidence;
                
                if (sigData.signal !== filterCriteria.signal.toUpperCase()) match = false;
            }

            if (match) {
                 const liveData = await fetchLivePrice(symbol);
                 results.push({
                     symbol,
                     price: liveData.price,
                     changePercent: liveData.changePercent,
                     ...metadata
                 });
            }
        } catch (err) {
             logger.warn(`Scan market failed for ${symbol}: ${err.message}`);
        }
    }

    return {
        scannedCount: symbolsToScan.length,
        matchCount: results.length,
        matches: results
    };
};
