
const express = require("express");
const router = express.Router();

const {
    addBook,
    getAllBooks,
    getBookById,
    updateBook,
    deleteBook,
    searchBooks
} = require("../controllers/bookController");

const protect = require("../middleware/authMiddleware");
const admin = require("../middleware/adminMiddleware");

// ADMIN ONLY
router.post("/", protect, admin, addBook);
router.put("/:id", protect, admin, updateBook);
router.delete("/:id", protect, admin, deleteBook);

// PUBLIC ROUTES
router.get("/", getAllBooks);
router.get("/search", searchBooks);
router.get("/:id", getBookById);

module.exports = router;
