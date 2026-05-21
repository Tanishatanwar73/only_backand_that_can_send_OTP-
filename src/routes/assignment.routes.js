const express = require("express");

const router = express.Router();

const {
    uploadAssignment,
    getAssignments
} = require("../controllers/assignment.controller");

const {
    protect
} = require("../middlewares/auth.middleware");

const upload = require("../middlewares/upload.middleware");



// UPLOAD ASSIGNMENT
router.post(
    "/upload",
    protect,
    upload.single("file"),
    uploadAssignment
);


// GET ASSIGNMENTS
router.get(
    "/",
    protect,
    getAssignments
);

module.exports = router;
