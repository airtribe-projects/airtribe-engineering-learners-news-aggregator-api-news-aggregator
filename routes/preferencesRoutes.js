const express = require('express');
const User = require('../models/User');
const authMiddleware = require('../middleware/authMiddleware'); 

const router = express.Router();


router.get('/preferences', authMiddleware, async (req, res) => {
    try {
        const user = await User.findById(req.user.id).select('preferences');
        if (!user) return res.status(404).json({ message: 'User not found' });

        res.json({ preferences: user.preferences || {} });
    } catch (error) {
        res.status(500).json({ message: 'Server Error' });
    }
});

//
router.put('/preferences', authMiddleware, async (req, res) => {
    try {
        const { categories, languages } = req.body;

        const user = await User.findByIdAndUpdate(
            req.user.id,
            { $set: { "preferences.categories": categories, "preferences.languages": languages } },
            { new: true, upsert: true } 
        );

        res.json({ message: "Preferences updated successfully", preferences: user.preferences });
    } catch (error) {
        res.status(500).json({ message: "Server Error" });
    }
});



module.exports = router;
