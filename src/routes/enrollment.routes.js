const express = require("express");

const router = express.Router();

const {
    enrollCourse,
    getEnrollments
} = require("../controllers/enrollment.controller");

const {
    protect
} = require("../middlewares/auth.middleware");



// ENROLL COURSE
router.post(
    "/",
    protect,
    enrollCourse
);


// GET ENROLLMENTS
router.get(
    "/",
    protect,
    getEnrollments
);

module.exports = router;
