import axios from 'axios';
import { apiKeys } from '../config/apiKeys.js';
import { logger } from '../utils/logger.js';

const NEWS_API_URL = 'https://newsapi.org/v2/everything';

export const fetchNewsForSymbol = async (symbol, daysBack = 3) => {
    if (!apiKeys.newsApi) {
        logger.error('NewsAPI Key missing. Cannot fetch news.');
        return [];
    }

    try {
        // Remove exchange suffix to search clean company name or ticker
        const cleanSymbol = symbol.replace('.NS', '').replace('.BO', '');
        
        const fromDate = new Date();
        fromDate.setDate(fromDate.getDate() - daysBack);
        const fromStr = fromDate.toISOString().split('T')[0];

        // Search in Indian market context if symbol is simple, otherwise generic
        const q = `${cleanSymbol} NSE OR ${cleanSymbol} stock OR ${cleanSymbol} company`;

        const response = await axios.get(NEWS_API_URL, {
            params: {
                q,
                from: fromStr,
                sortBy: 'relevancy',
                language: 'en',
                apiKey: apiKeys.newsApi
            }
        });

        if (response.data && response.data.articles) {
            return response.data.articles.slice(0, 10); // Return top 10 articles
        }
        return [];
    } catch (error) {
        logger.error(`NewsAPI error for ${symbol}: ${error.message}`);
        return [];
    }
};
