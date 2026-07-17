const User = require('../models/User');
const ApiError = require('../utils/ApiError');

/**
 * GET /api/users/preferences
 */
const getPreferences = async (req, res) => {
  res.status(200).json({ success: true, data: { preferences: req.user.preferences } });
};

/**
 * PUT /api/users/preferences
 * Body may include any subset of: categories, sources, keywords, language, country
 */
const updatePreferences = async (req, res) => {
  const { categories, sources, keywords, language, country } = req.body;

  const user = await User.findById(req.user._id);
  if (!user) throw new ApiError(404, 'User not found');

  if (categories !== undefined) user.preferences.categories = categories;
  if (sources !== undefined) user.preferences.sources = sources;
  if (keywords !== undefined) user.preferences.keywords = keywords;
  if (language !== undefined) user.preferences.language = language;
  if (country !== undefined) user.preferences.country = country;

  await user.save();

  res.status(200).json({
    success: true,
    message: 'Preferences updated',
    data: { preferences: user.preferences },
  });
};

/**
 * POST /api/users/saved-articles
 * Body: { uri, title, url, source }
 */
const saveArticle = async (req, res) => {
  const { uri, title, url, source } = req.body;

  const user = await User.findById(req.user._id);

  const alreadySaved = user.savedArticles.some((a) => a.uri === uri || a.url === url);
  if (alreadySaved) {
    throw new ApiError(409, 'Article already saved');
  }

  user.savedArticles.push({ uri, title, url, source });
  await user.save();

  res.status(201).json({
    success: true,
    message: 'Article saved',
    data: { savedArticles: user.savedArticles },
  });
};

/**
 * GET /api/users/saved-articles
 */
const getSavedArticles = async (req, res) => {
  res.status(200).json({ success: true, data: { savedArticles: req.user.savedArticles } });
};

/**
 * DELETE /api/users/saved-articles/:articleId
 */
const removeSavedArticle = async (req, res) => {
  const { articleId } = req.params;
  const user = await User.findById(req.user._id);

  const before = user.savedArticles.length;
  user.savedArticles = user.savedArticles.filter((a) => a._id.toString() !== articleId);

  if (user.savedArticles.length === before) {
    throw new ApiError(404, 'Saved article not found');
  }

  await user.save();

  res.status(200).json({
    success: true,
    message: 'Saved article removed',
    data: { savedArticles: user.savedArticles },
  });
};

module.exports = {
  getPreferences,
  updatePreferences,
  saveArticle,
  getSavedArticles,
  removeSavedArticle,
};
