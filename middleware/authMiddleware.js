const jwt = require('jsonwebtoken');
const userModel = require('../models/userModel');

const JWT_SECRET = process.env.JWT_SECRET || 'airtribe_news_aggregator_secret_key';

const authMiddleware = (req, res, next) => {
    try {
        const authHeader = req.headers['authorization'] || req.headers['Authorization'];

        if (!authHeader || typeof authHeader !== 'string') {
            return res.status(401).json({ error: 'Access token required' });
        }

        // Handle both "Bearer <token>" and raw token
        let token = authHeader.trim();
        if (token.toLowerCase().startsWith('bearer ')) {
            token = token.slice(7).trim();
        }

        if (!token || token === 'null' || token === 'undefined') {
            return res.status(401).json({ error: 'Access token required' });
        }

        jwt.verify(token, JWT_SECRET, (err, decoded) => {
            if (err || !decoded || !decoded.email) {
                return res.status(401).json({ error: 'Invalid or expired token' });
            }

            const user = userModel.findByEmail(decoded.email);
            if (!user) {
                return res.status(401).json({ error: 'User not found or unauthorized' });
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
