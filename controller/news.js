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

const User = require('../models/user.js');
const Article = require('../models/article.js');

const markRead = async (req, res) => {
    try {
        const article = await Article.findById(req.params.id);
        if (!article) return res.status(404).json({ success: false, message: 'Article not found' });
        
        await User.updateOne({ _id: req.user.id }, { $addToSet: { readArticles: article._id } });
        res.status(200).json({ success: true, message: 'Article marked as read' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const markFavorite = async (req, res) => {
    try {
        const article = await Article.findById(req.params.id);
        if (!article) return res.status(404).json({ success: false, message: 'Article not found' });
        
        await User.updateOne({ _id: req.user.id }, { $addToSet: { favoriteArticles: article._id } });
        res.status(200).json({ success: true, message: 'Article marked as favorite' });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const getRead = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).populate('readArticles');
        res.status(200).json({ success: true, news: user.readArticles });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const getFavorites = async (req, res) => {
    try {
        const user = await User.findById(req.user.id).populate('favoriteArticles');
        res.status(200).json({ success: true, news: user.favoriteArticles });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const searchNews = async (req, res) => {
    try {
        // Reuse fetchNewsForPreferences with the single keyword
        const news = await fetchNewsForPreferences([req.params.keyword]);
        res.status(200).json({ success: true, news: news });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

module.exports = { getNews, markRead, markFavorite, getRead, getFavorites, searchNews };