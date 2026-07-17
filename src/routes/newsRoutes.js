const express = require('express');
const { query } = require('express-validator');
const validate = require('../middleware/validate');
const { protect } = require('../middleware/auth');
const { getPersonalizedFeed, searchArticles, getTrending } = require('../controllers/newsController');

const router = express.Router();

// Personalized feed requires a logged-in user (uses their saved preferences)
router.get('/feed', protect, getPersonalizedFeed);

router.get(
  '/search',
  [query('keyword').trim().notEmpty().withMessage('keyword query param is required')],
  validate,
  searchArticles
);

router.get('/trending', getTrending);

module.exports = router;
