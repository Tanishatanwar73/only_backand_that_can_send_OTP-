
exports.validateAssignment = (
    req,
    res,
    next
) => {

    if (!req.file) {

        return res.status(400).json({
            success: false,
            message: "Assignment File Required"
        });

    }

    next();
};