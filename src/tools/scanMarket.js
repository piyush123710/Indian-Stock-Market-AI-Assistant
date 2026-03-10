import { scannerFilters } from '../modules/scanner/filters.js';

export const handleScanMarket = async (args) => {
    const { filter_criteria } = args;
    
    // Fallback empty criteria if nothing strictly passed
    const criteria = filter_criteria || {};

    const data = await scannerFilters.scanMarketService(criteria);
    
    return {
        content: [
            {
                type: 'text',
                text: JSON.stringify(data, null, 2)
            }
        ]
    };
};
