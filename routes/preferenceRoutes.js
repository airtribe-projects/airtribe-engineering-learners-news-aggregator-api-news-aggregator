const express = require('express');
const router = express.Router();
const preferenceController = require('../controllers/preferenceController');
const authMiddleware = require('../middleware/authMiddleware');
const validate = require('../middleware/validate');
const { preferencesSchema } = require('../validators/schemas');

// User Preferences endpoints (protected)
router.get('/preferences', authMiddleware, preferenceController.getPreferences);
router.put('/preferences', authMiddleware, validate(preferencesSchema), preferenceController.updatePreferences);

module.exports = router;
