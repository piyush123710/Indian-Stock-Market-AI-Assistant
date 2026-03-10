import { portfolioService } from '../modules/portfolio/portfolio.service.js';

export const handlePlaceVirtualTrade = async (args) => {
    const { symbol, quantity, side } = args;
    
    if (!symbol) throw new Error("Symbol is required");
    if (!quantity || quantity <= 0) throw new Error("Quantity must be a positive number");
    if (!side || !['BUY', 'SELL'].includes(side.toUpperCase())) throw new Error("Side must be BUY or SELL");

    const data = await portfolioService.executeTrade(symbol, quantity, side.toUpperCase());
    
    return {
        content: [
            {
                type: 'text',
                text: JSON.stringify(data, null, 2)
            }
        ]
    };
};
