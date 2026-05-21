const jwt = require("jsonwebtoken");

exports.protect = async (req, res, next) => {

    try {

        const token = req.headers.authorization;

        if (!token) {
            return res.status(401).json({
                success: false,
                message: "Token Not Found"
            });
        }

        const splitToken = token.split(" ")[1];

        const decoded = jwt.verify(
            splitToken,
            process.env.JWT_SECRET
        );

        req.user = decoded;

        next();

    } catch (error) {

        return res.status(401).json({
            success: false,
            message: "Invalid Token"
        });

    }
};