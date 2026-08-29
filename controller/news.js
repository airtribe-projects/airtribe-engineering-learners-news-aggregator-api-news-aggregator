const { fetchNewsForPreferences } = require('../services/newsService.js');

const getNews = async (req, res) => {
    try {
        const news = await fetchNewsForPreferences(req.user.preferences);
        res.status(200).json({ success: true, news: news });
    } catch (error) {
        // The news API responded with an error status (invalid request, bad key, rate limit, ...)
        if (error.response) {
            const status = error.response.status;
            if (status === 401 || status === 403) {
                return res.status(502).json({ success: false, message: 'News service authentication failed' });
            }
            if (status === 429) {
                return res.status(503).json({ success: false, message: 'News service rate limit exceeded, please try again later' });
            }
            return res.status(502).json({ success: false, message: 'Invalid request to news service' });
        }

        // The request was sent but no response came back (network error, timeout, DNS, ...)
        if (error.request) {
            return res.status(503).json({ success: false, message: 'Unable to reach news service' });
        }

        res.status(500).json({ success: false, message: error.message });
    }
}

module.exports = { getNews };