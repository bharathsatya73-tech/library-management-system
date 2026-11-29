
const express = require("express");
const router = express.Router();

const {
    borrowBook,
    returnBook,
    getMyBorrowedBooks,
    payFine,
    getMyFines,
    getAllBorrows,
    getOverdueBooks
} = require("../controllers/borrowController");

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

// Borrow a book
router.post("/", protect, borrowBook);

// Return a book
router.put("/return/:borrowId", protect, returnBook);

// Get my borrowing history
router.get("/my-books", protect, getMyBorrowedBooks);

// Get my unpaid fines
router.get("/my-fines", protect, getMyFines);

// Pay fine
router.put("/pay/:borrowId", protect, payFine);

// Get all borrowing records (Admin only)
router.get("/all", protect, admin, getAllBorrows);

// Get all overdue books (Admin only)
router.get("/overdue", protect, admin, getOverdueBooks);

module.exports = router;
