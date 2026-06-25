
const express = require('express');
const router = express.Router();

const userModel = require('../models/User.model');
const authenticate = require('../middleware/auth.middleware');

const jwt = require('jsonwebtoken');
const bcrypt = require('bcrypt');

// User signup route
router.post('/signup', async (req, res) => {
  try {
    // Get user input
    const { name, email, password, preferences } = req.body;
    
    // Validate input
    if (!name || !email || !password || !preferences) {
      return res.status(400).json({ error: 'All fields are required' });
    }
    const existingUser = await userModel.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ error: 'User already exists' });
    }

    const isValidEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    if (!isValidEmail) {
      return res.status(400).json({ error: 'Invalid email format' });
    }

    
    // Sanity test will remove this later
    console.log('User signup data:', { name, email, password, preferences });

    // Hashing the password before saving it to the database
    const hashedPassword = await bcrypt.hash(password, 10);
    // Here our user is getting saved to the userModel
    const newUser = new userModel({ name, email, password: hashedPassword, preferences });
    await newUser.save();

    res.status(200).json({ message: 'User created successfully' });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ error: 'User already exists' });
    }
    res.status(500).json({ error: 'Signup failed' });
  }
});

// User login route
router.post('/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    
    // Validate input
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required' });
    }
    
   const user = await userModel.findOne({ email });
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
      return res.status(401).json({ error: 'Invalid email or password' });
    }

    // Generate JWT token
    const token = jwt.sign({ id: user._id, email: user.email }, process.env.JWT_SECRET, { expiresIn: '1d' });
    res.status(200).json({ message: 'Login successful', token });
  } catch (error) {
    res.status(500).json({ error: 'Login failed' });
  }
});

// User logout route
router.post('/logout', (req, res) => {
  try {
    
    res.status(200).json({ message: 'Logout successful' });
  } catch (error) {
    res.status(500).json({ error: 'Logout failed' });
  }
});

// Get user preferences route
router.get('/preferences', authenticate, async (req, res) => {
  try {
    const user = await userModel.findById(req.user.id);
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.status(200).json({ preferences: user.preferences });
  } catch (error) {
    res.status(500).json({ error: 'Failed to fetch preferences' });
  }
});

// Update user preferences route

router.put('/preferences', authenticate, async (req, res) => {
  try {
    const { preferences } = req.body;
    if (!Array.isArray(preferences) || !preferences.every((p) => typeof p === 'string')) {
      return res.status(400).json({ error: 'Preferences must be an array of strings' });
    }
    const user = await userModel.findByIdAndUpdate(req.user.id, { preferences }, { new: true });
    if (!user) {
      return res.status(404).json({ error: 'User not found' });
    }
    res.status(200).json({ message: 'Preferences updated successfully', preferences: user.preferences });
  } catch (error) {
    res.status(500).json({ error: 'Failed to update preferences' });
  }
});

module.exports = router;