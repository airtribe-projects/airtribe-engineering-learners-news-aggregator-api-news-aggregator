const newsApiService = require('../services/newsApiService');
const cacheService = require('../services/cacheService');

/**
 * GET /api/news/feed
 * Personalized feed built from the logged-in user's saved preferences.
 * Query params: page, count
 */
const getPersonalizedFeed = async (req, res) => {
  const { page = 1, count = 20 } = req.query;
  const { preferences } = req.user;

  const cacheKey = `feed:${req.user._id}:${page}:${count}`;

  const { data, fromCache } = await cacheService.getOrSet(cacheKey, () =>
    newsApiService.fetchByPreferences(preferences, { page: Number(page), count: Number(count) })
  );

  res.status(200).json({ success: true, fromCache, data });
};

/**
 * GET /api/news/search?keyword=...&lang=...&page=...&count=...&sortBy=...
 */
const searchArticles = async (req, res) => {
  const { keyword, lang = 'eng', page = 1, count = 20, sortBy = 'date' } = req.query;

  const cacheKey = `search:${keyword}:${lang}:${page}:${count}:${sortBy}`;

  const { data, fromCache } = await cacheService.getOrSet(cacheKey, () =>
    newsApiService.searchArticles({ keyword, lang, page: Number(page), count: Number(count), sortBy })
  );

  res.status(200).json({ success: true, fromCache, data });
};

/**
 * GET /api/news/trending?lang=...&category=...&count=...
 */
const getTrending = async (req, res) => {
  const { lang = 'eng', category, count = 20 } = req.query;

  const cacheKey = `trending:${lang}:${category || 'all'}:${count}`;

  const { data, fromCache } = await cacheService.getOrSet(cacheKey, () =>
    newsApiService.fetchTrending({ language: lang, category, count: Number(count) })
  );

  res.status(200).json({ success: true, fromCache, data });
};

module.exports = { getPersonalizedFeed, searchArticles, getTrending };
