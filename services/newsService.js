const axios = require('axios');

const fetchNewsForPreferences = async function (preferences) {
    if (!preferences || preferences.length === 0) {
        return [];
    }

    // Join the preferences array with ' OR ' for the q parameter
    let q = preferences.join(' OR ');
    q = q + 'language=en'

    try {
        const response = await axios.get('https://newsapi.org/v2/everything', {
            params: {
                q: q,
                apiKey: process.env.NEWS_API_KEY,
                sortBy: 'publishedAt',
                pageSize: 20
            }
        });

        // Return just the parsed articles array
        return response.data.articles || [];
    } catch (error) {
        console.error("Error fetching news:", error.message);
        throw error;
    }
};

module.exports = {
    fetchNewsForPreferences
};