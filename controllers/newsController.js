const axios = require('axios');
const User = require('../models/usersModel');
const Article = require('../models/articleModel');

exports.getNews = async (req, res) => {
  const user = await User.findById(req.user.userId);
  const { category, language } = user.preferences;

  try {
    const response = await axios.get(`https://newsapi.org/v2/top-headlines`, {
      params: {
        apiKey: process.env.NEWS_API_KEY,
        category,
        language
      }
    });

    const articles = response.data.articles;

     // Save to DB if not already present
    const savedArticles = await Promise.all(articles.map(async (art) => {
      const exists = await Article.findOne({ url: art.url });
      if (!exists) {
        return await Article.create({
          title: art.title,
          url: art.url,
          source: art.source.name,
          publishedAt: art.publishedAt
        });
      }
      return exists;
    }));

    res.json(savedArticles);

  } catch (err) {
    res.status(500).json({ message: 'Failed to fetch news' });
  }
};

exports.markRead = async (req, res) => {
  const articleId = req.params.id;
  const user = await User.findById(req.user.userId);
  const article = await Article.findById(articleId);
  if (!article) return res.status(404).json({ message: 'Article not found' });

  const alreadyRead = user.readArticles.some(a => a.url === article.url);
  if (!alreadyRead) {
    user.readArticles.push(article);
    await user.save();
  }

  res.json({ message: 'Article marked as read' });
};

exports.markFavorite = async (req, res) => {
  const articleId = req.params.id;
  const user = await User.findById(req.user.userId);
  const article = await Article.findById(articleId);
  if (!article) return res.status(404).json({ message: 'Article not found' });

  const alreadyFav = user.favoriteArticles.some(a => a.url === article.url);
  if (!alreadyFav) {
    user.favoriteArticles.push(article);
    await user.save();
  }

  res.json({ message: 'Article marked as favorite' });
};


exports.getRead = async (req, res) => {
  const user = await User.findById(req.user.userId);
  res.json(user.readArticles || []);
};

exports.getFavorites = async (req, res) => {
  const user = await User.findById(req.user.userId);
  res.json(user.favoriteArticles || []);
};

exports.searchNews = async (req, res) => {
  try {
    const response = await axios.get(`https://newsapi.org/v2/everything`, {
      params: {
        apiKey: process.env.NEWS_API_KEY,
        q: req.params.keyword
      }
    });
    res.json(response.data);
  } catch (err) {
    res.status(500).json({ message: 'Search failed' });
  }
};
