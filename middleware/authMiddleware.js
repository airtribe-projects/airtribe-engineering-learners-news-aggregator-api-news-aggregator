const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');

const JWT_SECRET = process.env.JWT_SECRET || 'airtribe_news_aggregator_secret_key';

const authMiddleware = (req, res, next) => {
    try {
        const authHeader = req.headers['authorization'] || req.headers['Authorization'];

        if (!authHeader) {
            return res.status(401).json({ error: 'Access token required' });
        }

        // Handle both "Bearer <token>" and raw token
        const token = authHeader.startsWith('Bearer ')
            ? authHeader.slice(7).trim()
            : authHeader.trim();

        if (!token) {
            return res.status(401).json({ error: 'Access token required' });
        }

        jwt.verify(token, JWT_SECRET, (err, decoded) => {
            if (err) {
                return res.status(401).json({ error: 'Invalid or expired token' });
            }

            const user = userModel.findByEmail(decoded.email);
            if (!user) {
                return res.status(401).json({ error: 'User not found' });
            }

            // Attach user to request object
            req.user = user;
            next();
        });
    } catch (error) {
        console.error('Authentication middleware error:', error);
        return res.status(500).json({ error: 'Internal server error during authentication' });
    }
};

module.exports = authMiddleware;
