exports.notFound = (req, res, next) => {

    res.status(404).json({
        success: false,
        message: "Route Not Found"
    });
};
const rateLimit = require("express-rate-limit");

const limiter = rateLimit({

    windowMs: 15 * 60 * 1000,

    max: 100,

    message: {
        success: false,
        message: "Too Many Requests, Try Again Later"
    }

});

module.exports = limiter;