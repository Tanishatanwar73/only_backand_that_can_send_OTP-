 exports.errorHandler = (err, req, res, next) => {

    err.statusCode = err.statusCode || 500;

    err.message = err.message || "Internal Server Error";

    res.status(err.statusCode).json({
        success: false,
        message: err.message
    });
};
 exports.validateRegister = (req, res, next) => {

    const { name, email, password } = req.body;

    if (!name || !email || !password) {

        return res.status(400).json({
            success: false,
            message: "All Fields Are Required"
        });

    }

    next();
};



exports.validateCourse = (req, res, next) => {

    const { title, description, price } = req.body;

    if (!title || !description || !price) {

        return res.status(400).json({
            success: false,
            message: "Course Fields Missing"
        });

    }

    next();
};