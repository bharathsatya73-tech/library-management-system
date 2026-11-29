const express = require("express");
const router = express.Router();

const {
    getDashboardStats
} = require("../controllers/dashboardController");

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

// Admin Dashboard Statistics
router.get("/stats", protect, admin, getDashboardStats);

module.exports = router;