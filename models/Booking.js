import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema(
    {
        student: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },

        skill: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'Skill',
            required: true
        },

        sessionDate: {
            type: Date,
            required: [true, 'Session date is required'],
            validate: {
                validator: function (value) {
                    return value > new Date();
                },
                message: 'Session date must be in the future'
            }
        },

        message: {
            type: String,
            trim: true,
            maxlength: [500, 'Message cannot exceed 500 characters'],
            default: ''
        },

        status: {
            type: String,
            enum: ['pending', 'accepted', 'rejected', 'completed'],
            default: 'pending'
        }
    },
    {
        timestamps: true
    }
);

const Booking = mongoose.model('Booking', bookingSchema);

export default Booking;
