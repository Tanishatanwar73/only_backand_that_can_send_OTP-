const Assignment = require("../models/Assignment");

exports.uploadAssignment = async (req, res) => {

    try {

        res.status(201).json({
            success: true,
            message: "Assignment Uploaded"
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};

exports.getAssignments = async (req, res) => {

    try {

        const assignments = await Assignment.find()
            .populate("student", "name email")
            .populate("course", "title");

        res.status(200).json({
            success: true,
            assignments
        });

    } catch (error) {

        res.status(500).json({
            success: false,
            message: error.message
        });

    }
};