import express from 'express'
import {
  getPreferences,
  updatePreferences,
} from '../controllers/preferenceController.js'
import validatePreferences from '../middleware/validatePreferences.js'
import { protect } from '../middleware/authMiddlewares.js'

const router = express.Router()

router.get('/', protect, getPreferences)
router.put('/', protect, validatePreferences, updatePreferences)

export default router
