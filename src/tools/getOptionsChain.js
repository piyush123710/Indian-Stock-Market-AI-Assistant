import { getOptionsChainService } from '../modules/options/options.service.js';

export const handleGetOptionsChain = async (args) => {
    const { symbol, expiry } = args;
    if (!symbol) throw new Error("Symbol is required");

    const data = await getOptionsChainService(symbol, expiry);
    
    return {
        content: [
            {
                type: 'text',
                text: JSON.stringify(data, null, 2)
            }
        ]
    };
};
