exports.authorizeRoles = (...roles) => {

    return (req, res, next) => {

        if (!roles.includes(req.user.role)) {

            return res.status(403).json({
                success: false,
                message: "Access Denied"
            });

        }

        next();
    };
};
const multer = require("multer");

const storage = multer.diskStorage({});

const fileFilter = (req, file, cb) => {

    const allowedTypes = [
        "image/png",
        "image/jpeg",
        "application/pdf"
    ];

    if (allowedTypes.includes(file.mimetype)) {

        cb(null, true);

    } else {

        cb(new Error("Only Images And PDF Allowed"), false);

    }
};

const upload = multer({
    storage,
    fileFilter,
    limits: {
        fileSize: 5 * 1024 * 1024
    }
});

module.exports = upload;
