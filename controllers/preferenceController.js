const userModel = require('../models/userModel');

const getPreferences = async (req, res) => {
    try {
        const email = req.user.email;
        const preferences = userModel.getUserPreferences(email) || [];

        return res.status(200).json({ preferences });
    } catch (error) {
        console.error('Get preferences error:', error);
        return res.status(500).json({ error: 'Internal server error while fetching preferences' });
    }
};

const updatePreferences = async (req, res) => {
    try {
        const { preferences } = req.body;

        if (preferences === undefined) {
            return res.status(400).json({ error: 'Preferences are required' });
        }

        const email = req.user.email;
        const updatedPreferences = userModel.updateUserPreferences(email, preferences);

        if (updatedPreferences === null) {
            return res.status(404).json({ error: 'User not found' });
        }

        return res.status(200).json({
            message: 'Preferences updated successfully',
            preferences: updatedPreferences
        });
    } catch (error) {
        console.error('Update preferences error:', error);
        return res.status(500).json({ error: 'Internal server error while updating preferences' });
    }
};

module.exports = {
    getPreferences,
    updatePreferences
};
