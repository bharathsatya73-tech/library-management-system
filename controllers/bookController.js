
const Book = require("../models/Book");

// 1. ADD BOOK
const addBook = async (req, res) => {
    try {
        const {
            title,
            author,
            isbn,
            category,
            quantity
        } = req.body;

        if (!title || !author || !isbn || !category || quantity === undefined) {
            return res.status(400).json({
                message: "Please fill all fields"
            });
        }

        const existingBook = await Book.findOne({ isbn });

        if (existingBook) {
            return res.status(400).json({
                message: "Book with this ISBN already exists"
            });
        }

        const book = await Book.create({
            title,
            author,
            isbn,
            category,
            quantity,
            availableCopies: quantity
        });

        res.status(201).json({
            message: "Book added successfully",
            book
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// 2. GET ALL BOOKS
const getAllBooks = async (req, res) => {
    try {
        const books = await Book.find();

        res.status(200).json({
            count: books.length,
            books
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// 3. GET BOOK BY ID
const getBookById = async (req, res) => {
    try {
        const book = await Book.findById(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json({ book });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// 4. UPDATE BOOK
const updateBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndUpdate(
            req.params.id,
            req.body,
            {
                new: true,
                runValidators: true
            }
        );

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json({
            message: "Book updated successfully",
            book
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// 5. DELETE BOOK
const deleteBook = async (req, res) => {
    try {
        const book = await Book.findByIdAndDelete(req.params.id);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        res.status(200).json({
            message: "Book deleted successfully"
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// 6. SEARCH AND FILTER BOOKS
const searchBooks = async (req, res) => {
    try {
        const { title, author, category } = req.query;

        let filter = {};

        if (title) {
            filter.title = {
                $regex: title,
                $options: "i"
            };
        }

        if (author) {
            filter.author = {
                $regex: author,
                $options: "i"
            };
        }

        if (category) {
            filter.category = {
                $regex: category,
                $options: "i"
            };
        }

        const books = await Book.find(filter);

        res.status(200).json({
            count: books.length,
            books
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// EXPORT FUNCTIONS
module.exports = {
    addBook,
    getAllBooks,
    getBookById,
    updateBook,
    deleteBook,
    searchBooks
};
