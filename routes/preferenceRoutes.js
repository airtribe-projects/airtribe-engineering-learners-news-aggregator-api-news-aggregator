const express = require('express');
const router = express.Router();
const preferenceController = require('../controllers/preferenceController');
const authMiddleware = require('../middleware/authMiddleware');

// User Preferences endpoints (protected)
router.get('/preferences', authMiddleware, preferenceController.getPreferences);
router.put('/preferences', authMiddleware, preferenceController.updatePreferences);

module.exports = router;
