const Course = require("../models/Course");



// CREATE COURSE
exports.createCourse = async (req, res) => {

    try {

        const course = await Course.create({
            ...req.body,
            createdBy: req.user.id
        });

        res.status(201).json({
            success: true,
            message: "Course Created",
            course
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};



// GET ALL COURSES
exports.getCourses = async (req, res) => {

    try {

        const page = Number(req.query.page) || 1;

        const limit = Number(req.query.limit) || 5;

        const search = req.query.search || "";

        const skip = (page - 1) * limit;

        const courses = await Course.find({
            title: { $regex: search, $options: "i" }
        })
        .skip(skip)
        .limit(limit)
        .sort({ createdAt: -1 });

        res.status(200).json({
            success: true,
            count: courses.length,
            courses
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};



// GET COURSE BY ID
exports.getCourseById = async (req, res) => {

    try {

        const course = await Course.findById(req.params.id);

        if (!course) {
            return res.status(404).json({
                success: false,
                message: "Course Not Found"
            });
        }

        res.status(200).json({
            success: true,
            course
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};



// UPDATE COURSE
exports.updateCourse = async (req, res) => {

    try {

        const course = await Course.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.status(200).json({
            success: true,
            message: "Course Updated",
            course
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};



// DELETE COURSE
exports.deleteCourse = async (req, res) => {

    try {

        await Course.findByIdAndDelete(req.params.id);

        res.status(200).json({
            success: true,
            message: "Course Deleted"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};