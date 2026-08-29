const express = require('express');
const { signup, login, getPreferences, updatePreferences } = require('../controller/user.js');
const { protect } = require('../middlewares/authMiddleware.js');

const router = express.Router();

router.post('/signup', signup);
router.post('/login', login);
router.get('/preferences', protect, getPreferences);
router.put('/preferences', protect, updatePreferences);

module.exports = router;
