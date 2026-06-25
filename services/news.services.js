const CACHE_TTL_MS = 30 * 60 * 1000;
const cache = new Map();

const getNewsForPreferences = async (preferences) => {
  const cacheKey = [...preferences].sort().join(',').toLowerCase();

  const cached = cache.get(cacheKey);
  if (cached && cached.expiresAt > Date.now()) {
    return cached.articles;
  }

  const query = preferences.join(' OR ');
  const url = `https://newsapi.org/v2/everything?q=${encodeURIComponent(query)}&sortBy=publishedAt&apiKey=${process.env.NEWSAPI_KEY}`;

  const response = await fetch(url);
  if (!response.ok) {
    throw new Error(`NewsAPI request failed with status ${response.status}`);
  }

  const data = await response.json();
  const articles = data.articles || [];

  cache.set(cacheKey, { articles, expiresAt: Date.now() + CACHE_TTL_MS });

  return articles;
}

module.exports = { getNewsForPreferences };
