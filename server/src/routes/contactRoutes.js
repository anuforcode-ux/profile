import { Router } from 'express';
import { submitContactMessage } from '../controllers/contactController.js';
import { contactLimiter } from '../middleware/rateLimiter.js';
import { validateBody } from '../middleware/validateMiddleware.js';
import { contactSchema } from '../utils/validationSchemas.js';

const router = Router();

router.post('/', contactLimiter, validateBody(contactSchema), submitContactMessage);

export default router;
