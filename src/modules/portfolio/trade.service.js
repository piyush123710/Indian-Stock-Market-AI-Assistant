import { addTrade } from '../../database/portfolio.repository.js';
import { getLivePriceController } from '../marketData/marketData.controller.js';

export const executeVirtualTrade = async (symbol, quantity, side) => {
    // 1. Validate inputs
    if (!symbol || !quantity || !side) {
        throw new Error('Symbol, quantity, and side are required.');
    }
    
    if (quantity <= 0) {
        throw new Error('Quantity must be greater than 0.');
    }
    
    side = side.toUpperCase();
    if (side !== 'BUY' && side !== 'SELL') {
        throw new Error('Side must be BUY or SELL.');
    }

    // 2. Fetch live execution price
    const liveData = await getLivePriceController(symbol);
    const executionPrice = liveData.price;

    if (!executionPrice) {
        throw new Error(`Could not determine execution price for ${symbol}.`);
    }

    // 3. Record Trade in DB
    const result = await addTrade(symbol, quantity, executionPrice, side);

    return {
        orderId: `ORD-${Date.now()}`, // Simulated ID
        status: 'FILLED',
        symbol,
        side,
        quantity,
        executionPrice,
        transactionValue: quantity * executionPrice,
        timestamp: new Date().toISOString()
    };
};
