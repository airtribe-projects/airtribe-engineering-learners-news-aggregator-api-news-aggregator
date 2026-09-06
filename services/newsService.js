const axios = require('axios');

const NEWS_API_KEY = process.env.NEWS_API_KEY || 'cb6b01f156194bd694ba0064a90825a0';
const NEWS_API_BASE_URL = 'https://newsapi.org/v2';

const apiClient = axios.create({
    baseURL: NEWS_API_BASE_URL,
    timeout: 10000,
    headers: {
        'User-Agent': 'news-aggregator-api/1.0.0',
        'Accept': 'application/json'
    }
});

/**
 * Fetch news articles from NewsAPI based on user preferences.
 * @param {Array<string>|string} preferences - User preferences/categories
 * @returns {Promise<Array>} List of news articles
 */
const fetchNewsByPreferences = async (preferences) => {
    try {
        let query = '';

        if (Array.isArray(preferences) && preferences.length > 0) {
            const cleanPrefs = preferences
                .map(p => (typeof p === 'string' ? p.trim() : ''))
                .filter(Boolean);

            if (cleanPrefs.length > 0) {
                query = cleanPrefs.join(' OR ');
            }
        } else if (typeof preferences === 'string' && preferences.trim().length > 0) {
            query = preferences.trim();
        }

        let response;

        if (query) {
            // Search for articles matching user preference keywords
            response = await apiClient.get('/everything', {
                params: {
                    q: query,
                    apiKey: NEWS_API_KEY,
                    language: 'en',
                    sortBy: 'publishedAt'
                }
            });
        } else {
            // Fallback to top headlines when user has no preferences set
            response = await apiClient.get('/top-headlines', {
                params: {
                    country: 'us',
                    apiKey: NEWS_API_KEY
                }
            });
        }

        if (response.data && response.data.status === 'ok') {
            return response.data.articles || [];
        }

        throw new Error(response.data?.message || 'Failed to fetch news from external API');
    } catch (error) {
        if (error.response) {
            // External API responded with an error status (e.g. 401, 429, 500)
            const status = error.response.status;
            const message = error.response.data?.message || error.response.statusText || 'External News API error';
            const externalError = new Error(`NewsAPI Error (${status}): ${message}`);
            externalError.statusCode = status === 401 ? 502 : (status >= 400 && status < 500 ? 502 : 500);
            externalError.details = error.response.data;
            throw externalError;
        } else if (error.request) {
            // Request was made but no response received (network error / timeout)
            const networkError = new Error('NewsAPI Service Unavailable: No response received');
            networkError.statusCode = 503;
            throw networkError;
        } else {
            // Something happened setting up the request
            throw error;
        }
    }
};

module.exports = {
    fetchNewsByPreferences
};
