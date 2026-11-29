
const express = require("express");
const router = express.Router();

const {
    registerUser,
    loginUser,
    getAllStudents
} = require("../controllers/userController");

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

// Register user
router.post("/register", registerUser);

// Login user
router.post("/login", loginUser);

// User profile
router.get("/profile", protect, (req, res) => {
    res.status(200).json({
        message: "You accessed a protected route successfully!",
        user: req.user
    });
});

// Get all students (Admin only)
router.get("/students", protect, admin, getAllStudents);

module.exports = router;
