import { executeVirtualTrade } from './trade.service.js';
import { calculatePortfolioPnl } from './pnlCalculator.js';
import { getPortfolioRiskService } from './riskManager.js';

export const portfolioService = {
    executeTrade: executeVirtualTrade,
    getPnl: calculatePortfolioPnl,
    getRisk: getPortfolioRiskService
};
