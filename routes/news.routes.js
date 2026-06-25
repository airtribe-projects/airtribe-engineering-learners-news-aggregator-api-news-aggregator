
const express = require('express');
const router = express.Router();

const authenticate = require('../middleware/auth.middleware');
const userModel = require('../models/User.model');
const { getNewsForPreferences } = require('../services/news.services');


// Route to fetch news for authenticated users
router.get('/', authenticate,async (req, res) => {
    try {
        const user = await userModel.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }

    const news = await getNewsForPreferences(user.preferences);
    res.status(200).json({ news });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch news' });
  }
}); 

module.exports = router;