const express = require('express');
const router = express.Router();
const newsController = require('../controllers/newsController');
const authMiddleware = require('../middleware/authMiddleware');

// Specific GET endpoints (defined before parameterized routes)
router.get('/news/read', authMiddleware, newsController.getReadArticles);
router.get('/read', authMiddleware, newsController.getReadArticles);

router.get('/news/favorites', authMiddleware, newsController.getFavoriteArticles);
router.get('/favorites', authMiddleware, newsController.getFavoriteArticles);

// Search endpoint
router.get('/news/search/:keyword', authMiddleware, newsController.searchNews);
router.get('/search/:keyword', authMiddleware, newsController.searchNews);

// Mark as Read / Favorite endpoints
router.post('/news/:id/read', authMiddleware, newsController.markAsRead);
router.post('/:id/read', authMiddleware, newsController.markAsRead);

router.post('/news/:id/favorite', authMiddleware, newsController.markAsFavorite);
router.post('/:id/favorite', authMiddleware, newsController.markAsFavorite);

// Base News endpoints (preference based)
router.get('/news', authMiddleware, newsController.getNews);
router.get('/', authMiddleware, newsController.getNews);

module.exports = router;
