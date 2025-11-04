import express from 'express'
import { fetchNews } from '../controllers/newsController.js'
import { protect } from '../middleware/authMiddlewares.js'

const router = express.Router()

// GET /api/news
router.get('/', protect, fetchNews)

export default router
