export const getHomePage = (req, res) => {
    res.render('pages/home', {
        title: 'SkillSwap | Share Your Skills',
        description: 'Learn new skills and share your knowledge with other students.'
    });
};
