import { scanMarketService } from './marketScanner.js';
import { getSectorHeatmapService } from './sectorHeatmap.js';

// Optional wrapper for future filter expansion
export const scannerFilters = {
    scanMarketService,
    getSectorHeatmapService
};
