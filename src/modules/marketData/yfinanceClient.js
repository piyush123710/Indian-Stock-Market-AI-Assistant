import { getQuote, getHistorical } from '../../integrations/yahooFinance.js';
// Simple wrapper to match the directory structure constraint
export const yFinanceClient = {
    getQuote,
    getHistorical
};
