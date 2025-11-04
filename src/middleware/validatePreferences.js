const VALID_CATEGORIES = [
  'business',
  'entertainment',
  'general',
  'health',
  'science',
  'sports',
  'technology',
]
const VALID_LANGUAGES = ['en', 'ar', 'de', 'fr', 'it', 'es', 'ru', 'zh']

export const validatePreferences = (req, res, next) => {
  const { categories, languages } = req.body

  if (!Array.isArray(categories) || !Array.isArray(languages)) {
    return res
      .status(400)
      .json({ message: 'Categories and languages must be arrays' })
  }

  const invalidCategory = categories.find(
    (cat) => !VALID_CATEGORIES.includes(cat)
  )
  if (invalidCategory) {
    return res
      .status(400)
      .json({ message: `Invalid category: ${invalidCategory}` })
  }

  const invalidLang = languages.find((lang) => !VALID_LANGUAGES.includes(lang))
  if (invalidLang) {
    return res.status(400).json({ message: `Invalid language: ${invalidLang}` })
  }

  next()
}
export default validatePreferences
