const newsService = require('../services/newsService');
const userModel = require('../models/userModel');

/**
 * Controller to fetch news articles for authenticated user based on preferences
 * GET /news
 */
const getNews = async (req, res) => {
    try {
        const email = req.user.email;
        
        // Retrieve preferences from user object or model
        const preferences = req.user.preferences || userModel.getUserPreferences(email) || [];

        // Fetch news using external NewsAPI service
        const articles = await newsService.fetchNewsByPreferences(preferences);

        return res.status(200).json({
            news: articles
        });
    } catch (error) {
        console.error('Error in getNews controller:', error.message);

        if (error.statusCode) {
            return res.status(error.statusCode).json({
                error: error.message,
                details: error.details || undefined
            });
        }

        return res.status(500).json({
            error: 'Internal server error while fetching news'
        });
    }
};

module.exports = {
    getNews
};
