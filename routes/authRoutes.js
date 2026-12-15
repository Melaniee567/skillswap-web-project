import express from 'express';
import { getProfilePage } from '../controllers/authController.js';
import { isAuthenticated } from '../middleware/authMiddleware.js';

import {
    getRegisterPage,
    getLoginPage,
    registerUser,
    loginUser,
    logoutUser
} from '../controllers/authController.js';

const router = express.Router();

router.get('/register', getRegisterPage);
router.post('/register', registerUser);
router.get('/login', getLoginPage);
router.post('/login', loginUser);
router.post('/logout', logoutUser);
router.get('/profile', isAuthenticated, getProfilePage);

export default router;
