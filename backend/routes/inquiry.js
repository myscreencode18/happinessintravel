import { Router } from 'express'
import { createInquiry, getInquiries, updateStatus } from '../controllers/inquiryController.js'

const router = Router()

// Public
router.post('/', createInquiry)

// Admin (add auth middleware in production)
router.get('/', getInquiries)
router.patch('/:id/status', updateStatus)

export default router
