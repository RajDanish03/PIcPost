const express = require("express");
const router = express.Router();
const authController = require("../Controllers/authControll");

// Signup Route
router.post("/signup", authController.signup);

// Login Route
router.post("/login", authController.login);

module.exports = router;