import { Router } from 'express';
import {
  createProject,
  deleteProject,
  getProjectById,
  getProjects,
  updateProject,
} from '../controllers/projectController.js';
import { requireAdmin, requireAuth } from '../middleware/authMiddleware.js';
import { validateBody, validateObjectId } from '../middleware/validateMiddleware.js';
import { projectSchema, projectUpdateSchema } from '../utils/validationSchemas.js';

const router = Router();

router.get('/', getProjects);
router.get('/:id', validateObjectId('id'), getProjectById);

router.post('/', requireAuth, requireAdmin, validateBody(projectSchema), createProject);
router.put(
  '/:id',
  requireAuth,
  requireAdmin,
  validateObjectId('id'),
  validateBody(projectUpdateSchema),
  updateProject
);
router.delete('/:id', requireAuth, requireAdmin, validateObjectId('id'), deleteProject);

export default router;
