const newsService = require('../services/newsService');
const cacheService = require('../services/cacheService');
const userModel = require('../models/userModel');

const getNews = async (req, res) => {
    try {
        const preferences = req.user.preferences || userModel.getUserPreferences(req.user.email) || [];
        const articles = await newsService.fetchNewsByPreferences(preferences);
        return res.status(200).json({ news: articles });
    } catch (error) {
        return res.status(error.statusCode || 500).json({ error: error.message || 'Internal server error while fetching news' });
    }
};

const searchNews = async (req, res) => {
    try {
        const { keyword } = req.params;
        if (!keyword?.trim()) {
            return res.status(400).json({ error: 'Search keyword is required' });
        }
        const articles = await newsService.searchNews(keyword);
        return res.status(200).json({ query: keyword, news: articles, count: articles.length });
    } catch (error) {
        return res.status(error.statusCode || 500).json({ error: error.message || 'Internal server error while searching news' });
    }
};

const markAsRead = async (req, res) => {
    try {
        const { id } = req.params;
        const article = await cacheService.getArticleById(id);
        if (!article) return res.status(404).json({ error: 'Article not found' });

        userModel.markArticleAsRead(req.user.email, article);
        return res.status(200).json({ message: 'Article marked as read', articleId: id, article });
    } catch (error) {
        return res.status(500).json({ error: 'Internal server error while marking article as read' });
    }
};

const markAsFavorite = async (req, res) => {
    try {
        const { id } = req.params;
        const article = await cacheService.getArticleById(id);
        if (!article) return res.status(404).json({ error: 'Article not found' });

        userModel.markArticleAsFavorite(req.user.email, article);
        return res.status(200).json({ message: 'Article marked as favorite', articleId: id, article });
    } catch (error) {
        return res.status(500).json({ error: 'Internal server error while marking article as favorite' });
    }
};

const getReadArticles = async (req, res) => {
    const readArticles = userModel.getReadArticles(req.user.email);
    return res.status(200).json({ readArticles, news: readArticles, count: readArticles.length });
};

const getFavoriteArticles = async (req, res) => {
    const favoriteArticles = userModel.getFavoriteArticles(req.user.email);
    return res.status(200).json({ favoriteArticles, news: favoriteArticles, count: favoriteArticles.length });
};

module.exports = {
    getNews,
    searchNews,
    markAsRead,
    markAsFavorite,
    getReadArticles,
    getFavoriteArticles
};
