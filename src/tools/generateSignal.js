import { generateSignalService } from '../modules/signals/signal.service.js';

export const handleGenerateSignal = async (args) => {
    const { symbol, timeframe } = args;
    if (!symbol) throw new Error("Symbol is required");

    const data = await generateSignalService(symbol, timeframe);
    
    return {
        content: [
            {
                type: 'text',
                text: JSON.stringify(data, null, 2)
            }
        ]
    };
};
