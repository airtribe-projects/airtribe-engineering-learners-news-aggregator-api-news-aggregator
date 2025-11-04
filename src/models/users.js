import mongoose from 'mongoose'

const userSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  preferences: {
    categories: [{ type: String }],
    languages: [{ type: String }],
  },
  readArticles: [{ type: String }], // store article IDs
  favoriteArticles: [{ type: String }], // store article IDs
})

export default mongoose.model('User', userSchema)
