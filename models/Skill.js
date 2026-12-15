import mongoose from 'mongoose';

const skillSchema = new mongoose.Schema(
    {
        title: {
            type: String,
            required: [true, 'Skill title is required'],
            trim: true,
            minlength: [3, 'Title must be at least 3 characters'],
            maxlength: [100, 'Title cannot exceed 100 characters']
        },

        description: {
            type: String,
            required: [true, 'Description is required'],
            minlength: [20, 'Description must be at least 20 characters']
        },

        shortDescription: {
            type: String,
            required: [true, 'Short description is required'],
            maxlength: [150, 'Short description cannot exceed 150 characters'],
            trim: true
        },

        category: {
            type: String,
            required: [true, 'Category is required'],
            enum: [
                'Programming',
                'Languages',
                'Design',
                'Music',
                'Business',
                'Other'
            ]
        },

        level: {
            type: String,
            enum: ['Beginner', 'Intermediate', 'Advanced'],
            default: 'Beginner'
        },

        owner: {
            type: mongoose.Schema.Types.ObjectId,
            ref: 'User',
            required: true
        },

        price: {
            type: Number,
            min: [0, 'Price cannot be negative'],
            default: 0
        }
    },
    {
        timestamps: true
    }
);

const Skill = mongoose.model('Skill', skillSchema);

export default Skill;
