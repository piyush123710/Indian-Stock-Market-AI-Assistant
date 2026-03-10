import { detectUnusualActivityService } from '../modules/options/options.service.js';

export const handleDetectUnusualActivity = async (args) => {
    const { symbol } = args;
    if (!symbol) throw new Error("Symbol is required");

    const data = await detectUnusualActivityService(symbol);
    
    return {
        content: [
            {
                type: 'text',
                text: JSON.stringify(data, null, 2)
            }
        ]
    };
};
