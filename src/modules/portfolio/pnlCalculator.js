import { getLivePriceController } from '../marketData/marketData.controller.js';
import { getPositions, getPosition } from '../../database/portfolio.repository.js';
import { calculateStandardDeviation } from '../../utils/math.js';
import { getHistoricalDataController } from '../marketData/marketData.controller.js';

export const calculatePortfolioPnl = async () => {
    const positions = await getPositions();
    
    if (positions.length === 0) {
        return { totalPnl: 0, totalPnlPercent: 0, positions: [] };
    }

    let totalInvestment = 0;
    let totalCurrentValue = 0;
    let totalPnl = 0;

    const enrichedPositions = [];

    for (const pos of positions) {
        try {
            const liveData = await getLivePriceController(pos.symbol);
            
            const investment = pos.quantity * pos.average_price;
            const currentValue = pos.quantity * liveData.price;
            const pnl = currentValue - investment;
            const pnlPercent = (pnl / investment) * 100;

            totalInvestment += investment;
            totalCurrentValue += currentValue;
            totalPnl += pnl;

            enrichedPositions.push({
                symbol: pos.symbol,
                quantity: pos.quantity,
                averagePrice: pos.average_price,
                currentPrice: liveData.price,
                pnl,
                pnlPercent: Number(pnlPercent.toFixed(2)),
                currency: pos.currency
            });
        } catch (err) {
            // Ignore if a single symbol fails to fetch, keep others going
            console.error(`Error calculating pnl for ${pos.symbol}:`, err.message);
        }
    }

    const totalPnlPercent = totalInvestment > 0 ? (totalPnl / totalInvestment) * 100 : 0;

    return {
        totalInvestment: Number(totalInvestment.toFixed(2)),
        totalCurrentValue: Number(totalCurrentValue.toFixed(2)),
        totalPnl: Number(totalPnl.toFixed(2)),
        totalPnlPercent: Number(totalPnlPercent.toFixed(2)),
        positions: enrichedPositions
    };
};
