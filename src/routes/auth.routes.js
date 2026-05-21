const express = require("express");

const router = express.Router();

const {
    sendOTP,
    verifyOTP,
    registerUser,
    loginUser,
    logoutUser,
    getCurrentUser
} = require("../controllers/auth.controller");

const { protect } = require("../middlewares/auth.middleware");

const {
    validateRegister
} = require("../middlewares/validation.middleware");


// SEND OTP
router.post("/send-otp", sendOTP);


// VERIFY OTP
router.post("/verify-otp", verifyOTP);


// REGISTER
router.post(
    "/register",
    validateRegister,
    registerUser
);


// LOGIN
router.post("/login", loginUser);


// LOGOUT
router.post(
    "/logout",
    protect,
    logoutUser
);


// CURRENT USER
router.get(
    "/me",
    protect,
    getCurrentUser
);

module.exports = router;
