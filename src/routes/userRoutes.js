const express = require('express');
const { body } = require('express-validator');
const validate = require('../middleware/validate');
const { protect } = require('../middleware/auth');
const {
  getPreferences,
  updatePreferences,
  saveArticle,
  getSavedArticles,
  removeSavedArticle,
} = require('../controllers/userController');

const router = express.Router();

// All routes below require a valid JWT
router.use(protect);

router.get('/preferences', getPreferences);

router.put(
  '/preferences',
  [
    body('categories').optional().isArray().withMessage('categories must be an array'),
    body('sources').optional().isArray().withMessage('sources must be an array'),
    body('keywords').optional().isArray().withMessage('keywords must be an array'),
    body('language').optional().isString(),
    body('country').optional().isString(),
  ],
  validate,
  updatePreferences
);

router.get('/saved-articles', getSavedArticles);

router.post(
  '/saved-articles',
  [
    body('url').isURL().withMessage('A valid article url is required'),
    body('title').notEmpty().withMessage('title is required'),
  ],
  validate,
  saveArticle
);

router.delete('/saved-articles/:articleId', removeSavedArticle);

module.exports = router;
