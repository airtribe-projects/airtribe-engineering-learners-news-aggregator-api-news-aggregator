const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');

// User Registration endpoints
router.post('/register', authController.register);
router.post('/signup', authController.register);

// User Login endpoint
router.post('/login', authController.login);

module.exports = router;
