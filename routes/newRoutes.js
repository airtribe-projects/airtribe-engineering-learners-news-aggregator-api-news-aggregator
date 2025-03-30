const express = require('express');
const router = express.Router();
const authMiddleware = require('../middleware/authMiddleware');
const axios = require('axios');
const redis = require('redis');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

dotenv.config(); 

const client = redis.createClient(); 
client.connect().catch(console.error);

const NewsSchema = new mongoose.Schema({
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    articleId: String,
    title: String,
    url: String,
    category: String,
    status: { type: String, enum: ['read', 'favorite'] }
});
const News = mongoose.model('News', NewsSchema);

const NEWS_API_KEY = process.env.NEWS_API_KEY;


router.get('/news', authMiddleware, async (req, res) => {
    try {
        const userId = req.user.id;
        const cacheKey = `news:${userId}`;
        
        
        const cachedNews = await client.get(cacheKey);
        if (cachedNews) {
            return res.json(JSON.parse(cachedNews));
        }

        const user = await User.findById(userId);
        if (!user || !user.preferences?.categories) {
            return res.status(400).json({ message: 'No preferences set' });
        }

        const category = user.preferences.categories.join(',');
        const url = `https://newsapi.org/v2/top-headlines?category=${category}&apiKey=${NEWS_API_KEY}`;

        const response = await axios.get(url);
        const newsData = response.data;

       
        await client.setEx(cacheKey, 600, JSON.stringify(newsData));

        res.json(newsData);
    } catch (error) {
        console.error('Error fetching news:', error.message);
        res.status(500).json({ message: 'Failed to fetch news' });
    }
});


router.post('/news/:id/read', authMiddleware, async (req, res) => {
    try {
        const { id } = req.params;
        const { title, url, category } = req.body;

        await News.create({ userId: req.user.id, articleId: id, title, url, category, status: 'read' });
        res.json({ message: 'Article marked as read' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to mark as read' });
    }
});


router.post('/news/:id/favorite', authMiddleware, async (req, res) => {
    try {
        const { id } = req.params;
        const { title, url, category } = req.body;

        await News.create({ userId: req.user.id, articleId: id, title, url, category, status: 'favorite' });
        res.json({ message: 'Article marked as favorite' });
    } catch (error) {
        res.status(500).json({ message: 'Failed to mark as favorite' });
    }
});

router.get('/news/read', authMiddleware, async (req, res) => {
    const readNews = await News.find({ userId: req.user.id, status: 'read' });
    res.json(readNews);
});


router.get('/news/favorites', authMiddleware, async (req, res) => {
    const favoriteNews = await News.find({ userId: req.user.id, status: 'favorite' });
    res.json(favoriteNews);
});


router.get('/news/search/:keyword', authMiddleware, async (req, res) => {
    try {
        const { keyword } = req.params;
        const url = `https://newsapi.org/v2/everything?q=${keyword}&apiKey=${NEWS_API_KEY}`;
        const response = await axios.get(url);
        res.json(response.data);
    } catch (error) {
        res.status(500).json({ message: 'Failed to fetch search results' });
    }
});


setInterval(async () => {
    console.log('Refreshing news cache...');
    const users = await User.find();
    
    for (const user of users) {
        if (user.preferences?.categories) {
            const category = user.preferences.categories.join(',');
            const url = `https://newsapi.org/v2/top-headlines?category=${category}&apiKey=${NEWS_API_KEY}`;

            const response = await axios.get(url);
            await client.setEx(`news:${user.id}`, 600, JSON.stringify(response.data));
        }
    }
}, 600000); 
module.exports = router;
