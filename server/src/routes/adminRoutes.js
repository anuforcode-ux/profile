import { Router } from 'express';
import {
  deleteAdminMessage,
  getAdminMessages,
  getAdminProfile,
  loginAdmin,
  markMessageRead,
} from '../controllers/adminController.js';
import { requireAdmin, requireAuth } from '../middleware/authMiddleware.js';
import { loginLimiter } from '../middleware/rateLimiter.js';
import { validateBody, validateObjectId } from '../middleware/validateMiddleware.js';
import { loginSchema } from '../utils/validationSchemas.js';

const router = Router();

// Admin authentication (no public registration route)
router.post('/login', loginLimiter, validateBody(loginSchema), loginAdmin);
router.get('/me', requireAuth, requireAdmin, getAdminProfile);

// Protected contact message inbox management
router.get('/messages', requireAuth, requireAdmin, getAdminMessages);
router.patch('/messages/:id/read', requireAuth, requireAdmin, validateObjectId('id'), markMessageRead);
router.delete('/messages/:id', requireAuth, requireAdmin, validateObjectId('id'), deleteAdminMessage);

export default router;
