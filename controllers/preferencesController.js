const User = require('../models/usersModel');

exports.getPreferences = async (req, res) => {
  const user = await User.findById(req.user.userId);
  res.json(user.preferences);
};

exports.updatePreferences = async (req, res) => {
  const { category, language } = req.body;
  await User.findByIdAndUpdate(req.user.userId, {
    preferences: { category, language }
  });
  res.json({ message: 'Preferences updated' });
};
