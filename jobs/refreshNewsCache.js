const cache = require('../services/newsCache.js');
const { fetchNewsForPreferences } = require('../services/newsService.js');

let isRefreshing = false;
const REFRESH_INTERVAL_MS = 15 * 60 * 1000; // 15 minutes

const startNewsCacheRefresh = () => {
    setInterval(async () => {
        if (isRefreshing) {
            console.log("Background refresh is already running, skipping this cycle.");
            return;
        }

        isRefreshing = true;
        try {
            const keys = cache.getAllKeys();
            if (keys.length === 0) {
                console.log("No queries in cache to refresh.");
                return;
            }

            for (const key of keys) {
                await fetchNewsForPreferences([key]);
            }
            console.log("Background refresh completed.");
        } catch (error) {
            console.error("Failed:", error.message);
        } finally {
            isRefreshing = false;
        }
    }, REFRESH_INTERVAL_MS);
};

module.exports = { startNewsCacheRefresh };
