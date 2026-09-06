const DEFAULT_TTL_MS = parseInt(process.env.NEWS_CACHE_TTL_MS, 10) || 5 * 60 * 1000;

class CacheService {
    constructor(defaultTtl = DEFAULT_TTL_MS) {
        this.cache = new Map();
        this.articles = new Map();
        this.defaultTtl = defaultTtl;
    }

    async get(key) {
        const entry = this.cache.get(key);
        if (!entry) return null;
        if (entry.expiresAt && entry.expiresAt <= Date.now()) {
            this.cache.delete(key);
            return null;
        }
        return entry.data;
    }

    async set(key, data, ttlMs = this.defaultTtl) {
        this.cache.set(key, { data, expiresAt: Date.now() + ttlMs });
        return true;
    }

    async storeArticles(articles = []) {
        if (!Array.isArray(articles)) return;
        for (const article of articles) {
            if (article?.id) this.articles.set(article.id.toString(), article);
        }
    }

    async getArticleById(id) {
        return id ? (this.articles.get(id.toString()) || null) : null;
    }

    async clear() {
        this.cache.clear();
        this.articles.clear();
    }
}

module.exports = new CacheService();

