const users = []

// existing functions
export const addUser = (user) => users.push(user)
export const findUserByEmail = (email) =>
  users.find((user) => user.email === email)

// New: update preferences
export const updateUserPreferences = (email, preferences) => {
  const user = findUserByEmail(email)
  if (user) {
    user.preferences = preferences
    return user
  }
  return null
}

export const getUserPreferences = (email) => {
  const user = findUserByEmail(email)
  return user?.preferences || {}
}
