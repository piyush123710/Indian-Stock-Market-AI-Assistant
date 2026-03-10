import axios from 'axios';
import { apiKeys } from '../config/apiKeys.js';
import { logger } from '../utils/logger.js';

const ALPHAVANTAGE_API_URL = 'https://www.alphavantage.co/query';

export const getAlphaVantageData = async (functionName, params = {}) => {
    if (!apiKeys.alphaVantage) {
        logger.warn('AlphaVantage Key missing. Returning null for macro data.');
        return null;
    }

    try {
        const response = await axios.get(ALPHAVANTAGE_API_URL, {
            params: {
                function: functionName,
                apikey: apiKeys.alphaVantage,
                ...params
            }
        });
        
        if (response.data.Information && response.data.Information.includes('rate limit')) {
           logger.error('AlphaVantage rate limit reached.');
           throw new Error('AlphaVantage rate limit exceeded.');
        }

        return response.data;
    } catch (error) {
        logger.error(`AlphaVantage error for fn ${functionName}: ${error.message}`);
        return null;
    }
};
