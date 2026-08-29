const axios = require('axios');
const Article = require('../models/article.js');
const cache = require('./newsCache.js');

const CACHE_TTL_MS = 30 * 60 * 1000; // 30 minutes

const fetchNewsForPreferences = async function (preferences) {
    if (!preferences || preferences.length === 0) {
        return [];
    }

    // Join the preferences array with ' OR ' for the q parameter
    const q = preferences.join(' OR ');

    // 1. Check if cache is fresh
    const cacheIsFresh = await cache.isCacheFresh(q, CACHE_TTL_MS);
    if (cacheIsFresh) {
        console.log(`Cache HIT for query: ${q}`);
        // Fetch from MongoDB using text search, sorting by most recently published
        return Article.find({ $text: { $search: q } })
            .sort({ publishedAt: -1 })
            .limit(20);
    }

    console.log(`Cache MISS for query: ${q}. Fetching from NewsAPI...`);
    // 2. Fetch from NewsAPI
    try {
        const response = await axios.get('https://newsapi.org/v2/everything', {
            params: {
                q: q,
                language: 'en',
                apiKey: process.env.NEWS_API_KEY,
                sortBy: 'publishedAt',
                pageSize: 20
            }
        });

        const rawArticles = response.data.articles || [];

        // 3. Upsert into MongoDB
        const upsertPromises = rawArticles.map(article => {
            // Skip invalid articles
            if (!article.url || !article.title) return Promise.resolve(null);

            const articleData = {
                title: article.title,
                description: article.description || '',
                url: article.url,
                source: article.source ? article.source.name : 'Unknown',
                publishedAt: article.publishedAt ? new Date(article.publishedAt) : new Date(),
                cachedAt: new Date()
            };

            return Article.findOneAndUpdate(
                { url: articleData.url }, // dedup key
                { $set: articleData },
                { upsert: true, new: true }
            );
        });

        await Promise.all(upsertPromises);

        // 4. Mark cache fresh
        await cache.markCacheFresh(q);

        // Fetch back from DB to ensure consistent schema return matching cache hits
        return Article.find({ $text: { $search: q } })
            .sort({ publishedAt: -1 })
            .limit(20);
    } catch (error) {
        console.error("Error fetching news:", error.message);
        throw error;
    }
};

module.exports = {
    fetchNewsForPreferences
};