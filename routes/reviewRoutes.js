import express from 'express';

import {
    createReview,
    getReviews
} from '../controllers/reviewController.js';

import { isAuthenticated } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', getReviews);
router.post('/:bookingId', isAuthenticated, createReview);

export default router;