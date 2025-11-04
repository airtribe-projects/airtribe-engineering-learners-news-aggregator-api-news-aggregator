import express from 'express'
import authRoutes from './routes/authRoutes.js'
import preferencesRoutes from './routes/preferencesRoutes.js'
import newsRoutes from './routes/newsRoutes.js'
const app = express()

app.use(express.json())
app.use(express.urlencoded({ extended: true }))

// Routes
app.use('/api/auth', authRoutes)
app.use('/api/preferences', preferencesRoutes)
app.use('/api/news', newsRoutes)

export default app
