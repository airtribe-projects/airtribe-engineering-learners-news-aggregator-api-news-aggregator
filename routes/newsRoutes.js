const express = require('express');
const router = express.Router();
const newsController = require('../controllers/newsController');
const authMiddleware = require('../middleware/authMiddleware');

// Protected news endpoints
router.get('/news', authMiddleware, newsController.getNews);
router.get('/', authMiddleware, newsController.getNews);

module.exports = router;
