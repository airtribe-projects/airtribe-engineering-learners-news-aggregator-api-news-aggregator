const queryCache = new Map();

const isCacheFresh = async (key, ttlMs) => {
    const record = queryCache.get(key);
    if (!record) return false;
    
    const now = Date.now();
    if (now - record.fetchedAt < ttlMs) {
        return true;
    }
    return false;
};

const markCacheFresh = async (key) => {
    queryCache.set(key, { fetchedAt: Date.now() });
};

const getAllKeys = () => {
    return Array.from(queryCache.keys());
};

module.exports = {
    isCacheFresh,
    markCacheFresh,
    getAllKeys
};
