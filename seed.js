import dotenv from 'dotenv';
import mongoose from 'mongoose';
import bcrypt from 'bcryptjs';

import User from './models/User.js';
import Skill from './models/Skill.js';
import Booking from './models/Booking.js';
import Review from './models/Review.js';

import connectDB from './config/db.js';

dotenv.config();

const seedDatabase = async () => {
    try {
        await connectDB();

        await Review.deleteMany({});
        await Booking.deleteMany({});
        await Skill.deleteMany({});
        await User.deleteMany({});

        console.log('Old data cleared.');

        const hashedPassword = await bcrypt.hash('Test12345!', 12);

        const users = await User.insertMany([
            {
                name: 'Alex Johnson',
                email: 'alex@example.com',
                password: hashedPassword,
                bio: 'I enjoy teaching programming and web development.'
            },
            {
                name: 'Emma Wilson',
                email: 'emma@example.com',
                password: hashedPassword,
                bio: 'I can help students improve their English.'
            },
            {
                name: 'Daniel Smith',
                email: 'daniel@example.com',
                password: hashedPassword,
                bio: 'I love graphic design and creative projects.'
            },
            {
                name: 'Sophia Brown',
                email: 'sophia@example.com',
                password: hashedPassword,
                bio: 'I teach beginner piano and music theory.'
            },
            {
                name: 'Oliver Davis',
                email: 'oliver@example.com',
                password: hashedPassword,
                bio: 'I enjoy sharing business and marketing knowledge.'
            }
        ]);

        console.log('5 test users created.');

        const skills = await Skill.insertMany([
            {
                title: 'JavaScript Basics',
                shortDescription: 'Learn the fundamentals of JavaScript.',
                description: 'A beginner-friendly introduction to JavaScript, variables, functions, conditions and loops.',
                category: 'Programming',
                level: 'Beginner',
                owner: users[0]._id,
                price: 0
            },
            {
                title: 'Python for Beginners',
                shortDescription: 'Start programming with Python.',
                description: 'Learn Python syntax, variables, loops and functions through practical examples.',
                category: 'Programming',
                level: 'Beginner',
                owner: users[0]._id,
                price: 5
            },
            {
                title: 'HTML and CSS',
                shortDescription: 'Build your first web pages.',
                description: 'Learn how to structure web pages with HTML and style them using CSS.',
                category: 'Programming',
                level: 'Beginner',
                owner: users[0]._id,
                price: 0
            },
            {
                title: 'English Conversation',
                shortDescription: 'Improve your spoken English.',
                description: 'Practice everyday English conversations and develop confidence in speaking.',
                category: 'Languages',
                level: 'Intermediate',
                owner: users[1]._id,
                price: 5
            },
            {
                title: 'Academic English',
                shortDescription: 'Improve academic writing skills.',
                description: 'Learn essay structure, academic vocabulary and formal writing techniques.',
                category: 'Languages',
                level: 'Advanced',
                owner: users[1]._id,
                price: 10
            },
            {
                title: 'Spanish for Beginners',
                shortDescription: 'Learn basic Spanish phrases.',
                description: 'Explore basic Spanish grammar, vocabulary and useful everyday expressions.',
                category: 'Languages',
                level: 'Beginner',
                owner: users[1]._id,
                price: 0
            },
            {
                title: 'Logo Design',
                shortDescription: 'Create memorable brand logos.',
                description: 'Learn the principles of logo design, typography, colors and visual identity.',
                category: 'Design',
                level: 'Intermediate',
                owner: users[2]._id,
                price: 10
            },
            {
                title: 'Figma Fundamentals',
                shortDescription: 'Get started with Figma.',
                description: 'Learn to create layouts, prototypes and simple user interfaces in Figma.',
                category: 'Design',
                level: 'Beginner',
                owner: users[2]._id,
                price: 5
            },
            {
                title: 'Digital Illustration',
                shortDescription: 'Explore digital drawing.',
                description: 'Practice digital illustration techniques, composition and basic color theory.',
                category: 'Design',
                level: 'Intermediate',
                owner: users[2]._id,
                price: 10
            },
            {
                title: 'Piano Basics',
                shortDescription: 'Learn your first piano melodies.',
                description: 'Understand basic notes, rhythm and simple piano exercises for beginners.',
                category: 'Music',
                level: 'Beginner',
                owner: users[3]._id,
                price: 0
            },
            {
                title: 'Music Theory',
                shortDescription: 'Understand the basics of music.',
                description: 'Study musical notes, scales, chords and fundamental music theory concepts.',
                category: 'Music',
                level: 'Intermediate',
                owner: users[3]._id,
                price: 5
            },
            {
                title: 'Guitar for Beginners',
                shortDescription: 'Learn basic guitar chords.',
                description: 'Practice beginner guitar chords, strumming patterns and simple songs.',
                category: 'Music',
                level: 'Beginner',
                owner: users[3]._id,
                price: 5
            },
            {
                title: 'Digital Marketing',
                shortDescription: 'Discover online marketing.',
                description: 'Learn about social media marketing, content planning and digital campaigns.',
                category: 'Business',
                level: 'Intermediate',
                owner: users[4]._id,
                price: 10
            },
            {
                title: 'Public Speaking',
                shortDescription: 'Become a confident speaker.',
                description: 'Develop presentation skills, confidence and effective communication techniques.',
                category: 'Business',
                level: 'Beginner',
                owner: users[4]._id,
                price: 0
            },
            {
                title: 'Entrepreneurship Basics',
                shortDescription: 'Explore how to start a business.',
                description: 'Learn about business ideas, basic planning, target audiences and entrepreneurship.',
                category: 'Business',
                level: 'Intermediate',
                owner: users[4]._id,
                price: 10
            }
        ]);

        console.log('15 test skills created.');

        const bookings = await Booking.insertMany([
            {
                student: users[1]._id,
                skill: skills[0]._id,
                sessionDate: new Date(Date.now() + 86400000 * 2),
                message: 'I would like to learn JavaScript basics.',
                status: 'accepted'
            },
            {
                student: users[2]._id,
                skill: skills[3]._id,
                sessionDate: new Date(Date.now() + 86400000 * 3),
                message: 'I want to practice English conversation.',
                status: 'completed'
            },
            {
                student: users[3]._id,
                skill: skills[6]._id,
                sessionDate: new Date(Date.now() + 86400000 * 4),
                message: 'I am interested in learning logo design.',
                status: 'pending'
            }
        ]);

        console.log('3 test bookings created.');

        const reviews = await Review.insertMany([
            {
                booking: bookings[1]._id,
                reviewer: users[2]._id,
                rating: 5,
                comment: 'Excellent lesson! I learned a lot and enjoyed the session.'
            }
        ]);

        console.log('1 test review created.');

        console.log('Preparing database seed...');

    } catch (error) {
        console.error('Seed error:', error);
    } finally {
        await mongoose.connection.close();
    }
};

seedDatabase();