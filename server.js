import express from 'express';
import dotenv from 'dotenv';
import connectDB from './config/db.js';
import homeRoutes from './routes/homeRoutes.js';
import authRoutes from './routes/authRoutes.js';
import skillRoutes from './routes/skillRoutes.js';
import expressLayouts from 'express-ejs-layouts';
import session from 'express-session';
import MongoStore from 'connect-mongo';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';
import bookingRoutes from './routes/bookingRoutes.js';
import reviewRoutes from './routes/reviewRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// Configure EJS
app.set('view engine', 'ejs');
app.set('views', './views');
app.set('layout', 'layouts/main');
app.use(expressLayouts);

// Middleware
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(
    session({
        secret: process.env.SESSION_SECRET,
        resave: false,
        saveUninitialized: false,
        store: MongoStore.create({
            mongoUrl: process.env.MONGODB_URI,
            collectionName: 'sessions'
        }),
        cookie: {
            maxAge: 1000 * 60 * 60 * 24,
            httpOnly: true,
            sameSite: 'lax',
            secure: false
        }
    })
);
app.use(express.static('public'));
app.use((req, res, next) => {
    res.locals.currentUser = req.session.userId || null;
    next();
});

// Connect to MongoDB
await connectDB();

// Routes
app.use('/', homeRoutes);
app.use('/', authRoutes);
app.use('/skills', skillRoutes);
app.use('/bookings', bookingRoutes);
app.use('/reviews', reviewRoutes);

app.use(notFound);
app.use(errorHandler);

// Start server
app.listen(PORT, () => {
    console.log(`SkillSwap server is running on http://localhost:${PORT}`);
});
