import { Router } from 'express';
import {
  createAchievement,
  deleteAchievement,
  getAchievements,
  updateAchievement,
} from '../controllers/achievementController.js';
import { requireAdmin, requireAuth } from '../middleware/authMiddleware.js';
import { validateBody, validateObjectId } from '../middleware/validateMiddleware.js';
import { achievementSchema, achievementUpdateSchema } from '../utils/validationSchemas.js';

const router = Router();

router.get('/', getAchievements);

router.post('/', requireAuth, requireAdmin, validateBody(achievementSchema), createAchievement);
router.put(
  '/:id',
  requireAuth,
  requireAdmin,
  validateObjectId('id'),
  validateBody(achievementUpdateSchema),
  updateAchievement
);
router.delete('/:id', requireAuth, requireAdmin, validateObjectId('id'), deleteAchievement);

export default router;
