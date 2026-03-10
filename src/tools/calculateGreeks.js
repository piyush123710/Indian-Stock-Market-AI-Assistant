import { calculateGreeksService } from '../modules/options/options.service.js';

export const handleCalculateGreeks = async (args) => {
    const { option_contract } = args;
    if (!option_contract) throw new Error("option_contract is required");

    const data = await calculateGreeksService(option_contract);
    
    return {
        content: [
            {
                type: 'text',
                text: JSON.stringify(data, null, 2)
            }
        ]
    };
};
