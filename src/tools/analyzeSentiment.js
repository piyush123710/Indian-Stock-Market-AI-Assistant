import { analyzeNewsSentiment } from '../modules/signals/sentiment.service.js';

export const handleAnalyzeSentiment = async (args) => {
    const { symbol } = args;
    if (!symbol) throw new Error("Symbol is required");

    const data = await analyzeNewsSentiment(symbol);
    
    return {
        content: [
            {
                type: 'text',
                text: JSON.stringify(data, null, 2)
            }
        ]
    };
};
