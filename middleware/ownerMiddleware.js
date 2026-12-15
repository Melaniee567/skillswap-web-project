import mongoose from 'mongoose';
import Skill from '../models/Skill.js';

export const isSkillOwner = async (req, res, next) => {
    try {
        const showError = (statusCode, title, message) => {
            return res.status(statusCode).render('pages/error', {
                title: `${title} | SkillSwap`,
                errorTitle: title,
                errorMessage: message
            });
        };

        if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
            return showError(
                404,
                'Skill Not Found',
                'The requested skill could not be found.'
            );
        }

        const skill = await Skill.findById(req.params.id);

        if (!skill) {
            return showError(
                404,
                'Skill Not Found',
                'This skill does not exist or may have been deleted.'
            );
        }

        if (skill.owner.toString() !== req.session.userId.toString()) {
            return showError(
                403,
                'Access Denied',
                'You are not allowed to edit or delete this skill.'
            );
        }

        req.skill = skill;
        next();

    } catch (error) {
        console.error('Owner middleware error:', error);

        return res.status(500).render('pages/error', {
            title: 'Authorization Error | SkillSwap',
            errorTitle: 'Authorization Error',
            errorMessage: 'We could not verify your permission to access this skill. Please try again later.'
        });
    }
};
