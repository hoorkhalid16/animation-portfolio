import { Router } from 'express';
import { getAnimations } from '../controllers/animationsController.js';

const router = Router();

router.get('/', getAnimations);

export default router;

