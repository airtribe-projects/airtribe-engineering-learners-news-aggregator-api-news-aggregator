import axios from 'axios'
import User from '../models/users.js'

const NEWS_API_KEY = process.env.NEWS_API_KEY

export const fetchNews = async (req, res) => {
  try {
    const user = await User.findById(req.user).select('preferences')
    if (!user) return res.status(404).json({ message: 'User not found' })

    let { categories = [], languages = [] } = user.preferences || []

    if (categories.length === 0) categories = ['technology']
    if (languages.length === 0) languages = ['en']

    const languageQuery = languages[0]
    let articles = []

    // fetch news per valid category
    for (let category of categories) {
      // only use valid NewsAPI categories
      if (
        ![
          'business',
          'entertainment',
          'general',
          'health',
          'science',
          'sports',
          'technology',
        ].includes(category)
      )
        continue

      const response = await axios.get('https://newsapi.org/v2/top-headlines', {
        params: {
          category,
          language: languageQuery,
          apiKey: NEWS_API_KEY,
          pageSize: 10,
        },
      })
      articles = articles.concat(response.data.articles)
    }

    res.status(200).json({ articles })
  } catch (err) {
    console.error(err)
    if (err.response) {
      res
        .status(err.response.status)
        .json({ message: err.response.data.message })
    } else {
      res.status(500).json({ message: 'Server error', error: err.message })
    }
  }
}

// POST /news/:id/read
export const markAsRead = async (req, res) => {
  const user = await User.findById(req.user.id)
  if (!user.readArticles.includes(req.params.id)) {
    user.readArticles.push(req.params.id)
    await user.save()
  }
  res.json({ message: 'Article marked as read' })
}

// POST /news/:id/favorite
export const markAsFavorite = async (req, res) => {
  const user = await User.findById(req.user.id)
  if (!user.favoriteArticles.includes(req.params.id)) {
    user.favoriteArticles.push(req.params.id)
    await user.save()
  }
  res.json({ message: 'Article marked as favorite' })
}

// GET /news/read
export const getReadArticles = async (req, res) => {
  const user = await User.findById(req.user.id)
  res.json({ articles: user.readArticles || [] })
}

// GET /news/favorites
export const getFavoriteArticles = async (req, res) => {
  const user = await User.findById(req.user.id)
  res.json({ articles: user.favoriteArticles || [] })
}

// GET /news/search/:keyword
export const searchNews = async (req, res) => {
  const user = await User.findById(req.user.id)
  const articles = await fetchNewsFromAPI(user.preferences, req.user.id)

  const keyword = req.params.keyword.toLowerCase()
  const filtered = articles.filter(
    (a) =>
      a.title.toLowerCase().includes(keyword) ||
      (a.description && a.description.toLowerCase().includes(keyword))
  )

  res.json({ articles: filtered })
}
