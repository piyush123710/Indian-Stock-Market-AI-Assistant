import { calculateRSI, calculateMACD, calculateSMA } from './indicators.js';
import { analyzeNewsSentiment } from './sentiment.service.js';
import { detectPatterns } from './patternDetection.js';
import { getHistoricalDataController } from '../marketData/marketData.controller.js';

export const generateSignalService = async (symbol, timeframe = '1d') => {
    // 1. Fetch data
    const ohlcData = await getHistoricalDataController(symbol, 60); // Get last 60 days
    
    if (ohlcData.length < 30) {
        throw new Error(`Not enough historical data to generate signal for ${symbol}`);
    }

    const closes = ohlcData.map(d => d.close);
    const lastClose = closes[closes.length - 1];

    // 2. Calculate Indicators
    const rsi = calculateRSI(closes, 14);
    const macdResult = calculateMACD(closes);
    const sma20 = calculateSMA(closes, 20);
    const sma50 = calculateSMA(closes, 50);

    // 3. Detect Patterns
    const patterns = detectPatterns(ohlcData);

    // 4. Analyze Sentiment
    const sentiment = await analyzeNewsSentiment(symbol);

    // 5. Compute Confidence Score (0-100)
    let score = 50; // Neutral base

    // RSI Logic (30% weight)
    if (rsi < 30) score += 15; // Oversold (Bullish)
    else if (rsi < 40) score += 5;
    else if (rsi > 70) score -= 15; // Overbought (Bearish)
    else if (rsi > 60) score -= 5;

    // MACD Logic (30% weight)
    if (macdResult && macdResult.MACD && macdResult.signal) {
        if (macdResult.MACD > macdResult.signal && macdResult.histogram > 0) score += 15; // Bullish cross
        else if (macdResult.MACD < macdResult.signal && macdResult.histogram < 0) score -= 15; // Bearish cross
    }

    // SMA Trend Logic (20% weight)
    if (sma20 && sma50) {
        if (sma20 > sma50 && lastClose > sma20) score += 10; // Strong Uptrend
        else if (sma20 < sma50 && lastClose < sma20) score -= 10; // Strong Downtrend
    }

    // Sentiment Logic (20% weight)
    // Sentiment score is already 0-100 where 50 is neutral. 
    // Shift it to a -10 to +10 impact
    const sentimentImpact = (sentiment.score - 50) * 0.2; 
    score += sentimentImpact;

    // Pattern Logic (Bonus/Penalty)
    if (patterns.includes('Double Bottom (Bullish)')) score += 10;
    if (patterns.includes('Double Top (Bearish)')) score -= 10;

    // Boundary check
    score = Math.max(0, Math.min(100, score));

    // 6. Final Signal
    let finalSignal = 'HOLD';
    if (score >= 65) finalSignal = 'BUY';
    else if (score <= 35) finalSignal = 'SELL';

    return {
        symbol,
        signal: finalSignal,
        confidence: Number(score.toFixed(2)),
        technicals: {
            rsi: Number(rsi?.toFixed(2)),
            macd: macdResult ? Number(macdResult.MACD?.toFixed(2)) : null,
            macdSignal: macdResult ? Number(macdResult.signal?.toFixed(2)) : null,
            sma20: Number(sma20?.toFixed(2)),
            sma50: Number(sma50?.toFixed(2))
        },
        patternsDetected: patterns,
        sentiment: sentiment.signal
    };
};
