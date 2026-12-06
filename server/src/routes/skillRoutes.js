import { Router } from 'express';
import {
  createSkill,
  deleteSkill,
  getSkills,
  updateSkill,
} from '../controllers/skillController.js';
import { requireAdmin, requireAuth } from '../middleware/authMiddleware.js';
import { validateBody, validateObjectId } from '../middleware/validateMiddleware.js';
import { skillSchema, skillUpdateSchema } from '../utils/validationSchemas.js';

const router = Router();

router.get('/', getSkills);

router.post('/', requireAuth, requireAdmin, validateBody(skillSchema), createSkill);
router.put(
  '/:id',
  requireAuth,
  requireAdmin,
  validateObjectId('id'),
  validateBody(skillUpdateSchema),
  updateSkill
);
router.delete('/:id', requireAuth, requireAdmin, validateObjectId('id'), deleteSkill);

export default router;
