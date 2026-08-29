const express = require('express');
const router = express.Router();

const { getNews, markRead, markFavorite, getRead, getFavorites, searchNews } = require('../controller/news.js');

// Static routes
router.get('/', getNews);
router.get('/read', getRead);
router.get('/favorites', getFavorites);
router.get('/search/:keyword', searchNews);

// Parametric routes (must be declared after static routes)
router.post('/:id/read', markRead);
router.post('/:id/favorite', markFavorite);

module.exports = router;