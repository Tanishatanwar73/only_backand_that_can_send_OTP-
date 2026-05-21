
exports.validateCourse = (req, res, next) => {

    const {
        title,
        description,
        price,
        category
    } = req.body;

    if (
        !title ||
        !description ||
        !price ||
        !category
    ) {

        return res.status(400).json({
            success: false,
            message: "All Course Fields Are Required"
        });

    }

    if (price < 0) {

        return res.status(400).json({
            success: false,
            message: "Price Cannot Be Negative"
        });

    }

    next();
};