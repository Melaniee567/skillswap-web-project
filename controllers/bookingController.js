import Booking from '../models/Booking.js';
import Skill from '../models/Skill.js';
import Review from '../models/Review.js';

const showError = (res, statusCode, title, message) => {
    return res.status(statusCode).render('pages/error', {
        title: `${title} | SkillSwap`,
        errorTitle: title,
        errorMessage: message
    });
};

export const createBooking = async (req, res) => {
    try {
        const { sessionDate, message } = req.body;

        const skill = await Skill.findById(req.params.skillId);

        if (!skill) {
            return showError(
                res,
                404,
                'Skill Not Found',
                'Sorry, this skill does not exist or is no longer available.'
            );
        }

        if (skill.owner.toString() === req.session.userId.toString()) {
            return showError(
                res,
                400,
                'Booking Not Allowed',
                'You cannot book your own skill. Try exploring skills offered by other students.'
            );
        }

        await Booking.create({
            student: req.session.userId,
            skill: skill._id,
            sessionDate,
            message
        });

        res.redirect('/bookings');
    } catch (error) {
        console.error('Create booking error:', error);

        if (error.name === 'ValidationError') {
            return showError(
                res,
                400,
                'Invalid Booking',
                error.message
            );
        }

        return showError(
            res,
            500,
            'Booking Error',
            'We could not create your booking. Please try again later.'
        );
    }
};

export const getMyBookings = async (req, res) => {
    try {
        const bookings = await Booking.find({
            student: req.session.userId
        })
            .populate('skill')
            .populate('student', 'name email')
            .sort({ createdAt: -1 });

        const reviews = await Review.find({
            booking: { $in: bookings.map(booking => booking._id) }
        });

        const reviewedBookingIds = reviews.map(review =>
            review.booking.toString()
        );

        res.render('pages/bookings', {
            title: 'My Bookings | SkillSwap',
            bookings,
            reviewedBookingIds
        });
    } catch (error) {
        console.error('Get bookings error:', error);

        return showError(
            res,
            500,
            'Bookings Error',
            'We could not load your bookings. Please try again later.'
        );
    }
};

export const getReceivedBookings = async (req, res) => {
    try {
        const skills = await Skill.find({
            owner: req.session.userId
        });

        const skillIds = skills.map(skill => skill._id);

        const bookings = await Booking.find({
            skill: { $in: skillIds }
        })
            .populate('skill')
            .populate('student', 'name email')
            .sort({ createdAt: -1 });

        res.render('pages/received-bookings', {
            title: 'Received Bookings | SkillSwap',
            bookings
        });
    } catch (error) {
        console.error('Get received bookings error:', error);
        return showError(
            res,
            500,
            'Received Bookings Error',
            'We could not load received bookings. Please try again later.'
        );
    }
};

export const updateBookingStatus = async (req, res) => {
    try {
        const { status } = req.body;

        if (!['accepted', 'rejected', 'completed'].includes(status)) {
            return showError(
                res,
                400,
                'Invalid Booking Status',
                'The selected booking status is not valid.'
            );
        }

        const booking = await Booking.findById(req.params.id).populate('skill');

        if (!booking) {
            return showError(
                res,
                404,
                'Booking Not Found',
                'This booking does not exist or may have been deleted.'
            );
        }

        if (!booking.skill) {
            return showError(
                res,
                404,
                'Skill Not Found',
                'The skill connected to this booking could not be found.'
            );
        }

        if (booking.skill.owner.toString() !== req.session.userId.toString()) {
            return showError(
                res,
                403,
                'Access Denied',
                'You are not allowed to change the status of this booking.'
            );
        }

        if (booking.status === 'pending' && ['accepted', 'rejected'].includes(status)) {
            booking.status = status;
        } else if (booking.status === 'accepted' && status === 'completed') {
            booking.status = status;
        } else {
            return showError(
                res,
                400,
                'Invalid Status Change',
                'This booking cannot be moved to the selected status.'
            );
        }

        await booking.save();
        res.redirect('/bookings/received');
    } catch (error) {
        console.error('Update booking status error:', error);
        return showError(
            res,
            500,
            'Update Booking Error',
            'We could not update the booking status. Please try again later.'
        );
    }
};

export const deleteBooking = async (req, res) => {
    try {
        const booking = await Booking.findById(req.params.id);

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
                'You are not allowed to delete this booking.'
            );
        }

        if (!['pending', 'rejected'].includes(booking.status)) {
            return showError(
                res,
                400,
                'Cannot Delete Booking',
                'Only pending or rejected bookings can be deleted.'
            );
        }

        await Booking.findByIdAndDelete(req.params.id);

        res.redirect('/bookings');
    } catch (error) {
        console.error('Delete booking error:', error);
        return showError(
            res,
            500,
            'Delete Booking Error',
            'We could not delete this booking. Please try again later.'
        );
    }
};