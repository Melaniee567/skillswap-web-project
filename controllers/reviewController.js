import Review from '../models/Review.js';
import Booking from '../models/Booking.js';

// Display a consistent error page
const showError = (res, statusCode, title, message) => {
    return res.status(statusCode).render('pages/error', {
        title: `${title} | SkillSwap`,
        errorTitle: title,
        errorMessage: message
    });
};

// Create a review
export const createReview = async (req, res) => {
    try {
        const { rating, comment } = req.body;

        const booking = await Booking.findById(req.params.bookingId);

        if (!booking) {
            return showError(
                res,
                404,
                'Booking Not Found',
                'This booking does not exist or may have been deleted.'
            );
        }

        if (booking.student.toString() !== req.session.userId.toString()) {
            return showError(
                res,
                403,
                'Access Denied',
                'You are not allowed to review this booking.'
            );
        }

        if (booking.status !== 'completed') {
            return showError(
                res,
                400,
                'Review Not Allowed',
                'You can only review completed sessions.'
            );
        }

        const existingReview = await Review.findOne({
            booking: booking._id
        });

        if (existingReview) {
            return showError(
                res,
                400,
                'Review Already Exists',
                'You have already reviewed this session.'
            );
        }

        await Review.create({
            booking: booking._id,
            reviewer: req.session.userId,
            rating,
            comment
        });

        res.redirect('/bookings');
    } catch (error) {
        console.error('Create review error:', error);

        if (error.name === 'ValidationError') {
            return showError(
                res,
                400,
                'Invalid Review',
                'Please provide a valid rating and review comment.'
            );
        }

        if (error.code === 11000) {
            return showError(
                res,
                400,
                'Review Already Exists',
                'You have already reviewed this session.'
            );
        }

        return showError(
            res,
            500,
            'Review Error',
            'We could not create your review. Please try again later.'
        );
    }
};

// Display all reviews
export const getReviews = async (req, res) => {
    try {
        const reviews = await Review.find()
            .populate('reviewer', 'name')
            .populate({
                path: 'booking',
                populate: {
                    path: 'skill',
                    select: 'title'
                }
            })
            .sort({ createdAt: -1 });

        res.render('pages/reviews', {
            title: 'Student Reviews | SkillSwap',
            reviews
        });
    } catch (error) {
        console.error('Get reviews error:', error);

        return showError(
            res,
            500,
            'Reviews Error',
            'We could not load reviews. Please try again later.'
        );
    }
};
