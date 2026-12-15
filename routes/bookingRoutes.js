import express from 'express';

import {
    createBooking,
    getMyBookings,
    getReceivedBookings,
    updateBookingStatus,
    deleteBooking
} from '../controllers/bookingController.js';

import { isAuthenticated } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', isAuthenticated, getMyBookings);
router.get('/received', isAuthenticated, getReceivedBookings);
router.post('/:id/status', isAuthenticated, updateBookingStatus);
router.post('/:skillId', isAuthenticated, createBooking);
router.post('/:id/delete', isAuthenticated, deleteBooking);

export default router;