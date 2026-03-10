import { scannerFilters } from '../modules/scanner/filters.js';

export const handleGetSectorHeatmap = async () => {
    const data = await scannerFilters.getSectorHeatmapService();
    
    return {
        content: [
            {
                type: 'text',
                text: JSON.stringify(data, null, 2)
            }
        ]
    };
};
