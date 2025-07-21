const mongoose = require('mongoose');

const userSchema = new mongoose.Schema({
  name: { type: String, required: true }, 
  email: { type: String, unique: true, required: true },
  password: { type: String, required: true },
  preferences: {
    category: { type: String, default: "general" },
    language: { type: String, default: "en" }
  },
  readArticles: [{
  title: String,
  url: String,
  source: String,
  publishedAt: String
}],
  favoriteArticles: [{
  title: String,
  url: String,
  source: String,
  publishedAt: String
}]
});

module.exports = mongoose.model('User', userSchema);
