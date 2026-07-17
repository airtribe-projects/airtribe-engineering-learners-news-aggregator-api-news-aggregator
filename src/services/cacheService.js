const NodeCache = require('node-cache');

const ttlSeconds = parseInt(process.env.CACHE_TTL_SECONDS, 10) || 900; // 15 min default

// stdTTL = default time-to-live for every key; checkperiod = cleanup interval
const cache = new NodeCache({ stdTTL: ttlSeconds, checkperiod: 120 });

/**
 * Wraps a data-fetching function with caching.
 * If `key` exists in the cache, returns the cached value.
 * Otherwise calls `fetchFn`, caches the result, and returns it.
 *
 * This is what actually saves your free-tier NewsAPI.ai request quota:
 * identical queries within the TTL window never hit the external API again.
 */
async function getOrSet(key, fetchFn, ttl = ttlSeconds) {
  const cached = cache.get(key);
  if (cached !== undefined) {
    return { data: cached, fromCache: true };
  }

  const data = await fetchFn();
  cache.set(key, data, ttl);
  return { data, fromCache: false };
}

function invalidate(key) {
  cache.del(key);
}

function flushAll() {
  cache.flushAll();
}

function stats() {
  return cache.getStats();
}

module.exports = { getOrSet, invalidate, flushAll, stats };
