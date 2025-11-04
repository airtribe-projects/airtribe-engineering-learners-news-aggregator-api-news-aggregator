import User from '../models/users.js'

// GET /api/preferences
export const getPreferences = async (req, res) => {
  try {
    const user = await User.findById(req.user).select('preferences')
    if (!user) {
      return res.status(404).json({ message: 'User not found' })
    }

    // Return empty arrays if preferences are not set
    const preferences = user.preferences || { categories: [], languages: [] }

    res.status(200).json(preferences)
  } catch (err) {
    res.status(500).json({ message: 'Server error', error: err.message })
  }
}

// PUT /api/preferences
export const updatePreferences = async (req, res) => {
  try {
    const { categories, languages } = req.body

    if (!Array.isArray(categories) || !Array.isArray(languages)) {
      return res
        .status(400)
        .json({ message: 'Categories and languages must be arrays' })
    }

    const user = await User.findByIdAndUpdate(
      req.user, // now a string ID
      { preferences: { categories, languages } },
      { new: true }
    ).select('preferences')

    if (!user) return res.status(404).json({ message: 'User not found' })

    res.json({
      message: 'Preferences updated successfully',
      preferences: user.preferences,
    })
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message })
  }
}
