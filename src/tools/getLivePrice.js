import { getLivePriceController } from '../modules/marketData/marketData.controller.js';

export const handleGetLivePrice = async (args) => {
    const { symbol } = args;
    if (!symbol) throw new Error("Symbol is required");

    const data = await getLivePriceController(symbol);
    
    return {
        content: [
            {
                type: 'text',
                text: JSON.stringify(data, null, 2)
            }
        ]
    };
};
