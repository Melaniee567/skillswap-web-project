export const notFound = (req, res, next) => {
    res.status(404).render('pages/error', {
        title: 'Page Not Found | SkillSwap',
        errorTitle: 'Page Not Found',
        errorMessage: 'Sorry, the page you are looking for does not exist.'
    });
};



export const errorHandler = (err, req, res, next) => {
    console.error(err.stack);

    const statusCode = err.status || 500;

    res.status(statusCode).render('pages/error', {
        title: `Error ${statusCode} | SkillSwap`,
        errorTitle: statusCode === 404
            ? 'Page Not Found'
            : 'Something Went Wrong',
        errorMessage: statusCode === 404
            ? 'Sorry, the page you are looking for does not exist.'
            : 'An unexpected error occurred. Please try again later.'
    });
};
