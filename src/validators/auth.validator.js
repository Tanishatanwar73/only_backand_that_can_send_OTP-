exports.validateRegister = (req, res, next) => {

    const {
        name,
        email,
        password
    } = req.body;

    if (!name || !email || !password) {

        return res.status(400).json({
            success: false,
            message: "All Fields Are Required"
        });

    }

    if (password.length < 6) {

        return res.status(400).json({
            success: false,
            message: "Password Must Be At Least 6 Characters"
        });

    }

    next();
};




exports.validateLogin = (req, res, next) => {

    const {
        email,
        password
    } = req.body;

    if (!email || !password) {

        return res.status(400).json({
            success: false,
            message: "Email And Password Required"
        });

    }

    next();
};




exports.validateOTP = (req, res, next) => {

    const {
        email,
        otp
    } = req.body;

    if (!email || !otp) {

        return res.status(400).json({
            success: false,
            message: "Email And OTP Required"
        });

    }

    next();
};