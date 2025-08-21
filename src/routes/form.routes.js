import { Router } from 'express';
import { createLead, validateLead } from '../controllers/form.controller.js';

const router = Router();

router.post('/', validateLead, createLead);

export default router;
