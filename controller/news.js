const { fetchNewsForPreferences } = require('../services/newsService.js');

const getNews = async (req, res) => {
    try {
        const news = await fetchNewsForPreferences(req.user.preferences);
        res.status(200).json({ success: true, news: news });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

module.exports = { getNews };