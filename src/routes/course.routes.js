const express = require("express");

const router = express.Router();

const {
    createCourse,
    getCourses,
    getCourseById,
    updateCourse,
    deleteCourse
} = require("../controllers/course.controller");

const {
    protect
} = require("../middlewares/auth.middleware");

const {
    authorizeRoles
} = require("../middlewares/role.middleware");

const {
    validateCourse
} = require("../middlewares/validation.middleware");



// CREATE COURSE
router.post(
    "/",
    protect,
    authorizeRoles("admin"),
    validateCourse,
    createCourse
);


// GET ALL COURSES
router.get(
    "/",
    getCourses
);


// GET COURSE BY ID
router.get(
    "/:id",
    getCourseById
);


// UPDATE COURSE
router.patch(
    "/:id",
    protect,
    authorizeRoles("admin"),
    updateCourse
);


// DELETE COURSE
router.delete(
    "/:id",
    protect,
    authorizeRoles("admin"),
    deleteCourse
);

module.exports = router;