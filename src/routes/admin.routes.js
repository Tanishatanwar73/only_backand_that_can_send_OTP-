const express = require("express");

const router = express.Router();

const {
    getAllUsers,
    deleteUser
} = require("../controllers/admin.controller");

const {
    protect
} = require("../middlewares/auth.middleware");

const {
    authorizeRoles
} = require("../middlewares/role.middleware");



// GET ALL USERS
router.get(
    "/users",
    protect,
    authorizeRoles("admin"),
    getAllUsers
);


// DELETE USER
router.delete(
    "/users/:id",
    protect,
    authorizeRoles("admin"),
    deleteUser
);

module.exports = router;
