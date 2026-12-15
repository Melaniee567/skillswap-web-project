import express from 'express';
import { isAuthenticated } from '../middleware/authMiddleware.js';
import { isSkillOwner } from '../middleware/ownerMiddleware.js';

import {
    getSkillsPage,
    getCreateSkillPage,
    createSkill,
    getSkillDetails,
    getEditSkillPage,
    updateSkill,
    deleteSkill
} from '../controllers/skillController.js';

const router = express.Router();

router.get('/', getSkillsPage);
router.get('/create', isAuthenticated, getCreateSkillPage);
router.post('/create', isAuthenticated, createSkill);
router.get('/:id/edit', isAuthenticated, isSkillOwner, getEditSkillPage);
router.post('/:id/edit', isAuthenticated, isSkillOwner, updateSkill);
router.post('/:id/delete', isAuthenticated, isSkillOwner, deleteSkill);
router.get('/:id', getSkillDetails);

export default router;
