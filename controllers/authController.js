import bcrypt from 'bcryptjs';
import User from '../models/User.js';

const showError = (res, statusCode, title, message) => {
    return res.status(statusCode).render('pages/error', {
        title: `${title} | SkillSwap`,
        errorTitle: title,
        errorMessage: message
    });
};


export const getRegisterPage = (req, res) => {
    res.render('pages/register', {
        title: 'Create Account | SkillSwap'
    });
};

export const getLoginPage = (req, res) => {
    res.render('pages/login', {
        title: 'Login | SkillSwap'
    });
};


export const registerUser = async (req, res) => {
    try {
        const { name, email, password } = req.body;

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return showError(
                res,
                400,
                'Registration Failed',
                'An account with this email already exists. Please use a different email address.'
            );
        }

        const hashedPassword = await bcrypt.hash(password, 12);

        const newUser = await User.create({
            name,
            email,
            password: hashedPassword
        });

        req.session.userId = newUser._id;

        res.redirect('/');

    } catch (error) {
        console.error('Registration error:', error);
        return showError(
            res,
            500,
            'Registration Error',
            'Something went wrong while creating your account. Please try again later.'
        );
    }
};


export const loginUser = async (req, res) => {
    try {
        const { password } = req.body;
        const email = req.body.email.trim().toLowerCase();

        const user = await User.findOne({ email });

        if (!user) {
            return showError(
                res,
                400,
                'Login Failed',
                'Invalid email or password. Please check your credentials and try again.'
            );
        }

        const isPasswordCorrect = await bcrypt.compare(
            password,
            user.password
        );

        if (!isPasswordCorrect) {
            return showError(
                res,
                400,
                'Login Failed',
                'Invalid email or password. Please check your credentials and try again.'
            );
        }

        req.session.userId = user._id;

        res.redirect('/');

    } catch (error) {
        console.error('Login error:', error);
        return showError(
            res,
            500,
            'Login Error',
            'Something went wrong while logging you in. Please try again later.'
        );
    }
};


export const logoutUser = (req, res) => {
    req.session.destroy((error) => {
        if (error) {
            console.error('Logout error:', error);
            return showError(
                res,
                500,
                'Logout Failed',
                'We could not log you out. Please try again.'
            );
        }

        res.clearCookie('connect.sid');
        res.redirect('/');
    });
};

export const getProfilePage = (req, res) => {
    res.render('pages/profile', {
        title: 'My Profile | SkillSwap'
    });
};