const axios = require('axios');
const crypto = require('crypto');
const cacheService = require('./cacheService');
const userModel = require('../models/userModel');

const NEWS_API_KEY = process.env.NEWS_API_KEY || 'cb6b01f156194bd694ba0064a90825a0';
const NEWS_API_BASE_URL = 'https://newsapi.org/v2';
const DEFAULT_REFRESH_INTERVAL_MS = parseInt(process.env.NEWS_REFRESH_INTERVAL_MS, 10) || 5 * 60 * 1000;

let refreshTimer = null;

const apiClient = axios.create({
    baseURL: NEWS_API_BASE_URL,
    timeout: 10000,
    headers: {
        'User-Agent': 'news-aggregator-api/1.0.0',
        'Accept': 'application/json'
    }
});

const generateArticleId = (article, index = 0) => {
    const raw = (article.url || article.title || `article_${index}`).trim();
    return `art_${crypto.createHash('md5').update(raw).digest('hex').slice(0, 10)}`;
};

const normalizeArticles = (articles = []) => {
    return articles.map((article, idx) => ({
        id: article.id || generateArticleId(article, idx),
        source: article.source || null,
        author: article.author || null,
        title: article.title || '',
        description: article.description || null,
        url: article.url || '',
        urlToImage: article.urlToImage || null,
        publishedAt: article.publishedAt || null,
        content: article.content || null
    }));
};

const getPreferencesCacheKey = (preferences) => {
    if (Array.isArray(preferences) && preferences.length > 0) {
        const sorted = [...preferences].map(p => (typeof p === 'string' ? p.trim().toLowerCase() : '')).filter(Boolean).sort();
        if (sorted.length > 0) return `news:pref:${sorted.join(',')}`;
    } else if (typeof preferences === 'string' && preferences.trim().length > 0) {
        return `news:pref:${preferences.trim().toLowerCase()}`;
    }
    return 'news:headlines:default';
};

const handleApiError = (error, context = 'fetch') => {
    if (error.response) {
        const status = error.response.status;
        const message = error.response.data?.message || error.response.statusText || `External News API ${context} error`;
        const err = new Error(`NewsAPI Error (${status}): ${message}`);
        err.statusCode = (status >= 400 && status < 500) ? 502 : 500;
        err.details = error.response.data;
        return err;
    }
    if (error.request) {
        const err = new Error('NewsAPI Service Unavailable: No response received');
        err.statusCode = 503;
        return err;
    }
    return error;
};

const fetchNewsByPreferences = async (preferences, forceRefresh = false) => {
    const cacheKey = getPreferencesCacheKey(preferences);

    if (!forceRefresh) {
        const cached = await cacheService.get(cacheKey);
        if (cached) return cached;
    }

    try {
        let query = '';
        if (Array.isArray(preferences) && preferences.length > 0) {
            const clean = preferences.map(p => (typeof p === 'string' ? p.trim() : '')).filter(Boolean);
            if (clean.length > 0) query = clean.join(' OR ');
        } else if (typeof preferences === 'string' && preferences.trim().length > 0) {
            query = preferences.trim();
        }

        const endpoint = query ? '/everything' : '/top-headlines';
        const params = query
            ? { q: query, apiKey: NEWS_API_KEY, language: 'en', sortBy: 'publishedAt' }
            : { country: 'us', apiKey: NEWS_API_KEY };

        const response = await apiClient.get(endpoint, { params });

        if (response.data && response.data.status === 'ok') {
            const normalized = normalizeArticles(response.data.articles || []);
            await cacheService.storeArticles(normalized);
            await cacheService.set(cacheKey, normalized);
            return normalized;
        }

        throw new Error(response.data?.message || 'Failed to fetch news from external API');
    } catch (error) {
        throw handleApiError(error, 'fetch');
    }
};

const searchNews = async (keyword, forceRefresh = false) => {
    if (!keyword || typeof keyword !== 'string' || keyword.trim().length === 0) {
        const err = new Error('Search keyword cannot be empty');
        err.statusCode = 400;
        throw err;
    }

    const clean = keyword.trim();
    const cacheKey = `news:search:${clean.toLowerCase()}`;

    if (!forceRefresh) {
        const cached = await cacheService.get(cacheKey);
        if (cached) return cached;
    }

    try {
        const response = await apiClient.get('/everything', {
            params: { q: clean, apiKey: NEWS_API_KEY, language: 'en', sortBy: 'relevancy' }
        });

        if (response.data && response.data.status === 'ok') {
            const normalized = normalizeArticles(response.data.articles || []);
            await cacheService.storeArticles(normalized);
            await cacheService.set(cacheKey, normalized);
            return normalized;
        }

        throw new Error(response.data?.message || 'Failed to search news from external API');
    } catch (error) {
        throw handleApiError(error, 'search');
    }
};

const refreshCachedNews = async () => {
    try {
        const users = userModel.getAllUsers();
        const preferencesSet = new Set();

        for (const user of users) {
            if (Array.isArray(user.preferences) && user.preferences.length > 0) {
                const key = user.preferences.map(p => (typeof p === 'string' ? p.trim().toLowerCase() : '')).filter(Boolean).sort().join(',');
                if (key) preferencesSet.add(key);
            }
        }

        await fetchNewsByPreferences([], true);
        for (const prefString of preferencesSet) {
            await fetchNewsByPreferences(prefString.split(','), true);
        }
    } catch (err) {
        console.error('[Background Job] Error during periodic cache refresh:', err.message);
    }
};

const startPeriodicNewsRefresh = (intervalMs = DEFAULT_REFRESH_INTERVAL_MS) => {
    if (refreshTimer) clearInterval(refreshTimer);
    refreshTimer = setInterval(refreshCachedNews, intervalMs);
    if (refreshTimer.unref) refreshTimer.unref();
};

const stopPeriodicNewsRefresh = () => {
    if (refreshTimer) {
        clearInterval(refreshTimer);
        refreshTimer = null;
    }
};

module.exports = {
    fetchNewsByPreferences,
    searchNews,
    refreshCachedNews,
    startPeriodicNewsRefresh,
    stopPeriodicNewsRefresh
};
