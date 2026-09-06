const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const validate = require('../middleware/validate');
const { registerSchema, loginSchema } = require('../validators/schemas');

// User Registration endpoints with validation
router.post('/register', validate(registerSchema), authController.register);
router.post('/signup', validate(registerSchema), authController.register);

// User Login endpoint with validation
router.post('/login', validate(loginSchema), authController.login);

module.exports = router;
