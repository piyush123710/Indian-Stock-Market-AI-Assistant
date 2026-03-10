import { calculatePortfolioPnl } from './pnlCalculator.js';
import { getPositions } from '../../database/portfolio.repository.js';
import { calculateStandardDeviation } from '../../utils/math.js';
import { getHistoricalDataController } from '../marketData/marketData.controller.js';

export const getPortfolioRiskService = async () => {
    // Basic risk scoring based on historical volatility of active positions
    const positions = await getPositions();
    if (positions.length === 0) {
        return { riskScore: 0, riskLevel: 'LOW', positionsRisk: [] };
    }

    let totalVolatilityScore = 0;
    const positionRisks = [];

    for (const pos of positions) {
        try {
            // Fetch last 30 days of data to calculate price standard deviation (volatility)
            const ohlc = await getHistoricalDataController(pos.symbol, 30);
            const closes = ohlc.map(d => d.close);
            
            if (closes.length < 10) continue;

            const meanClose = closes.reduce((a, b) => a + b) / closes.length;
            const stdDev = calculateStandardDeviation(closes);
            const volatilityPerc = (stdDev / meanClose) * 100; // std dev as % of mean price

            positionRisks.push({
                symbol: pos.symbol,
                volatilityPercent: Number(volatilityPerc.toFixed(2)),
                weight: pos.quantity // Simplified, a proper risk engine uses portfolio value weights
            });

            totalVolatilityScore += volatilityPerc;
        } catch (err) {
            console.error(`Risk calculation failed for ${pos.symbol}`, err.message);
        }
    }

    const avgVolatility = totalVolatilityScore / (positionRisks.length || 1);
    
    // Convert avg % volatility into a 1-100 risk score. 
    // Say, 5% daily volatility is highly risky (score ~80-100)
    let riskScore = Math.min((avgVolatility / 5) * 100, 100);

    let riskLevel = 'MODERATE';
    if (riskScore < 20) riskLevel = 'LOW';
    if (riskScore > 60) riskLevel = 'HIGH';

    return {
        riskScore: Number(riskScore.toFixed(0)),
        riskLevel,
        avgDailyVolatilityPercent: Number(avgVolatility.toFixed(2)),
        positionBreakdown: positionRisks
    };
};
