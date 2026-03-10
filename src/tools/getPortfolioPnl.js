import { portfolioService } from '../modules/portfolio/portfolio.service.js';

export const handleGetPortfolioPnl = async () => {
    const pnlData = await portfolioService.getPnl();
    const riskData = await portfolioService.getRisk();
    
    // Combine PnL and Risk into one rich response
    const data = {
        ...pnlData,
        risk: riskData
    };

    return {
        content: [
            {
                type: 'text',
                text: JSON.stringify(data, null, 2)
            }
        ]
    };
};
