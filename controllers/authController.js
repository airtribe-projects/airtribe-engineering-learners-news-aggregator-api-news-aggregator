const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const User = require('../models/usersModel');
const { validateRegistration } = require('../utils/validateInput');

exports.register = async (req, res) => {
  const { name, email, password } = req.body;
  const errors = validateRegistration({ name, email, password });
  if (errors.length > 0) return res.status(400).json({ errors });
  
  if (!email || password.length < 6) return res.status(400).json({ message: 'Invalid input' });

  const exists = await User.findOne({ email });
  if (exists) return res.status(409).json({ message: 'User already exists' });

  const hashed = await bcrypt.hash(password, 10);
  const user = await User.create({ name, email, password: hashed });
  res.status(201).json({ message: 'Registered successfully', userId: user._id });
};

exports.login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) return res.status(404).json({ message: 'User not found' });

  const match = await bcrypt.compare(password, user.password);
  if (!match) return res.status(401).json({ message: 'Incorrect password' });

  const token = jwt.sign({ userId: user._id }, process.env.JWT_SECRET, { expiresIn: '1h' });
  res.json({ token, name: user.name });
};
