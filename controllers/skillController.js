import Skill from '../models/Skill.js';

// Display a consistent error page
const showError = (res, statusCode, title, message) => {
    return res.status(statusCode).render('pages/error', {
        title: `${title} | SkillSwap`,
        errorTitle: title,
        errorMessage: message
    });
};

// Escape special characters in search input
const escapeRegex = (text) => {
    return text.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
};

// Display all skills with search, sorting and pagination
export const getSkillsPage = async (req, res) => {
    try {
        const search = req.query.search || '';
        const sort = req.query.sort || 'newest';

        const page = Math.max(1, parseInt(req.query.page) || 1);
        const limit = 6;
        const skip = (page - 1) * limit;

        let sortOption = { createdAt: -1 };

        if (sort === 'oldest') {
            sortOption = { createdAt: 1 };
        } else if (sort === 'title') {
            sortOption = { title: 1 };
        }

        const safeSearch = escapeRegex(search);

        const filter = search
            ? {
                $or: [
                    { title: { $regex: safeSearch, $options: 'i' } },
                    { description: { $regex: safeSearch, $options: 'i' } },
                    { category: { $regex: safeSearch, $options: 'i' } }
                ]
            }
            : {};

        const totalSkills = await Skill.countDocuments(filter);
        const totalPages = Math.ceil(totalSkills / limit);

        const skills = await Skill.find(filter)
            .populate('owner', 'name')
            .sort(sortOption)
            .skip(skip)
            .limit(limit);

        res.render('pages/skills', {
            title: 'Explore Skills | SkillSwap',
            skills,
            search,
            sort,
            page,
            totalPages
        });

    } catch (error) {
        console.error('Error loading skills:', error);

        return showError(
            res,
            500,
            'Skills Error',
            'We could not load the skills. Please try again later.'
        );
    }
};

// Display the create skill page
export const getCreateSkillPage = (req, res) => {
    res.render('pages/create-skill', {
        title: 'Share a Skill | SkillSwap'
    });
};

// Create a new skill
export const createSkill = async (req, res) => {
    try {
        const {
            title,
            description,
            shortDescription,
            category,
            level,
            price
        } = req.body;

        const newSkill = await Skill.create({
            title,
            description,
            shortDescription,
            category,
            level,
            price: Number(price),
            owner: req.session.userId
        });

        res.redirect('/skills');

    } catch (error) {
        console.error('Create skill error:', error);

        if (error.name === 'ValidationError' || error.name === 'CastError') {
            return showError(
                res,
                400,
                'Invalid Skill Information',
                'Please check the skill details and make sure all fields contain valid information.'
            );
        }

        return showError(
            res,
            500,
            'Create Skill Error',
            'We could not create your skill. Please try again later.'
        );
    }
};

// Display skill details
export const getSkillDetails = async (req, res) => {
    try {
        const skill = await Skill.findById(req.params.id)
            .populate('owner', 'name email createdAt');

        if (!skill) {
            return showError(
                res,
                404,
                'Skill Not Found',
                'Sorry, this skill does not exist or may have been deleted.'
            );
        }

        res.render('pages/skill-details', {
            title: `${skill.title} | SkillSwap`,
            skill
        });

    } catch (error) {
        console.error('Error loading skill details:', error);

        if (error.name === 'CastError') {
            return showError(
                res,
                404,
                'Skill Not Found',
                'The requested skill could not be found.'
            );
        }

        return showError(
            res,
            500,
            'Skill Details Error',
            'We could not load this skill. Please try again later.'
        );
    }
};

// Display the edit skill page
export const getEditSkillPage = (req, res) => {
    res.render('pages/edit-skill', {
        title: 'Edit Skill | SkillSwap',
        skill: req.skill
    });
};

// Update an existing skill
export const updateSkill = async (req, res) => {
    try {
        const skill = req.skill;

        skill.title = req.body.title;
        skill.shortDescription = req.body.shortDescription;
        skill.description = req.body.description;
        skill.category = req.body.category;
        skill.level = req.body.level;
        skill.price = Number(req.body.price);

        await skill.save();

        res.redirect(`/skills/${skill._id}`);

    } catch (error) {
        console.error('Update skill error:', error);

        if (error.name === 'ValidationError' || error.name === 'CastError') {
            return showError(
                res,
                400,
                'Invalid Skill Information',
                'Please check the information you entered and try again.'
            );
        }

        return showError(
            res,
            500,
            'Update Skill Error',
            'We could not update your skill. Please try again later.'
        );
    }
};

// Delete a skill
export const deleteSkill = async (req, res) => {
    try {
        const skill = req.skill;

        await Skill.findByIdAndDelete(skill._id);

        res.redirect('/skills');

    } catch (error) {
        console.error('Delete skill error:', error);

        return showError(
            res,
            500,
            'Delete Skill Error',
            'We could not delete your skill. Please try again later.'
        );
    }
};
