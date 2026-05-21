const Enrollment = require("../models/Enrollment");

exports.enrollCourse = async (req, res) => {

    try {

        const enrollment = await Enrollment.create({
            student: req.user.id,
            course: req.body.course
        });

        res.status(201).json({
            success: true,
            message: "Course Enrolled Successfully",
            enrollment
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};



exports.getEnrollments = async (req, res) => {

    try {

        const enrollments = await Enrollment.find()
        .populate("student", "name email")
        .populate("course", "title");

        res.status(200).json({
            success: true,
            enrollments
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};
