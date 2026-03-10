import { fetchLivePrice, fetchHistoricalOHLC } from './marketData.service.js';

export const getLivePriceController = async (symbol) => {
    return await fetchLivePrice(symbol);
};

export const getHistoricalDataController = async (symbol, daysBack) => {
    return await fetchHistoricalOHLC(symbol, daysBack);
};
