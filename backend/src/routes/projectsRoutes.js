import { Router } from 'express';
import { createProject, getProjects } from '../controllers/projectsController.js';
import { requireAdminKey } from '../middleware/requireAdminKey.js';

const router = Router();

router.get('/', getProjects);
router.post('/', requireAdminKey, createProject);

export default router;

