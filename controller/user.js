const User = require('../models/user.js');
const jwt = require('jsonwebtoken');

// Helper function to generate a JWT token
const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d' // Token expires in 30 days
    });
};

// Every preference must be a non-empty string
const isValidPreferencesArray = (preferences) =>
    Array.isArray(preferences) && preferences.every((p) => typeof p === 'string' && p.trim().length > 0);

const signup = async (req, res) => {
    try {
        const { name, email, password, preferences } = req.body;

        if (preferences !== undefined && !isValidPreferencesArray(preferences)) {
            return res.status(400).json({ success: false, message: 'Preferences must be an array of non-empty strings' });
        }

        // Check if user already exists
        const userExists = await User.findOne({ email });
        if (userExists) {
            return res.status(400).json({ success: false, message: 'User already exists' });
        }

        // Create user (password gets hashed automatically by the pre-save hook)
        const user = await User.create({ name, email, password, preferences });

        res.status(200).json({
            success: true,
            _id: user._id,
            name: user.name,
            preferences: user.preferences,
            email: user.email,
            token: generateToken(user._id)
        });
    } catch (error) {
        if (error.name === 'ValidationError') {
            return res.status(400).json({ success: false, message: error.message });
        }
        res.status(500).json({ success: false, message: error.message });
    }
};

const login = async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user by email
        const user = await User.findOne({ email });

        // Check if user exists and password matches
        if (user && (await user.matchPassword(password))) {
            res.status(200).json({
                success: true,
                _id: user._id,
                name: user.name,
                email: user.email,
                preferences: user.preferences,
                token: generateToken(user._id)
            });
        } else {
            res.status(401).json({ success: false, message: 'Invalid email or password' });
        }
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
};

const getPreferences = async (req, res) => {
    try {
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }
        res.status(200).json({ success: true, preferences: user.preferences });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

const updatePreferences = async (req, res) => {
    try {
        const { preferences } = req.body;
        const user = await User.findById(req.user.id);
        if (!user) {
            return res.status(404).json({ success: false, message: 'User not found' });
        }
        if (!isValidPreferencesArray(preferences) || preferences.length === 0) {
            return res.status(400).json({ success: false, message: 'Atleast one preference required, as an array of non-empty strings' });
        }
        user.preferences = preferences;
        await user.save();
        res.status(200).json({ success: true, preferences: user.preferences });
    } catch (error) {
        res.status(500).json({ success: false, message: error.message });
    }
}

module.exports = { signup, login, getPreferences, updatePreferences };
