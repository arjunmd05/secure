const express = require("express");
const router = express.Router();
const { registerUser, loginUser } = require("../controllers/authController");
const decryptRequest = require("../middleware/decryptRequest");

// Register
router.post("/register", decryptRequest, registerUser);

// Login
router.post("/login", decryptRequest, loginUser);

module.exports = router;
