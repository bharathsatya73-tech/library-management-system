
const Borrow = require("../models/Borrow");
const Book = require("../models/Book");

// Fine per overdue day
const FINE_PER_DAY = 5;

// 1. BORROW BOOK
const borrowBook = async (req, res) => {
    try {
        const { bookId } = req.body;

        if (!bookId) {
            return res.status(400).json({
                message: "Please provide book ID"
            });
        }

        const book = await Book.findById(bookId);

        if (!book) {
            return res.status(404).json({
                message: "Book not found"
            });
        }

        if (book.availableCopies <= 0) {
            return res.status(400).json({
                message: "Book is not available"
            });
        }

        const existingBorrow = await Borrow.findOne({
            user: req.user.id,
            book: bookId,
            status: "borrowed"
        });

        if (existingBorrow) {
            return res.status(400).json({
                message: "You have already borrowed this book"
            });
        }

        const dueDate = new Date();
        dueDate.setDate(dueDate.getDate() + 7);

        const borrow = await Borrow.create({
            user: req.user.id,
            book: bookId,
            dueDate
        });

        book.availableCopies -= 1;
        await book.save();

        res.status(201).json({
            message: "Book borrowed successfully",
            borrow
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// 2. RETURN BOOK WITH FINE CALCULATION
const returnBook = async (req, res) => {
    try {
        const { borrowId } = req.params;

        const borrow = await Borrow.findOne({
            _id: borrowId,
            user: req.user.id,
            status: "borrowed"
        });

        if (!borrow) {
            return res.status(404).json({
                message: "Borrow record not found or already returned"
            });
        }

        const returnDate = new Date();

        let overdueDays = 0;

        if (returnDate > borrow.dueDate) {
            const difference =
                returnDate.getTime() - borrow.dueDate.getTime();

            overdueDays = Math.ceil(
                difference / (1000 * 60 * 60 * 24)
            );
        }

        const fineAmount = overdueDays * FINE_PER_DAY;

        borrow.status = "returned";
        borrow.returnDate = returnDate;
        borrow.fineAmount = fineAmount;

        await borrow.save();

        const book = await Book.findById(borrow.book);

        if (book) {
            book.availableCopies += 1;
            await book.save();
        }

        res.status(200).json({
            message: "Book returned successfully",
            overdueDays,
            finePerDay: FINE_PER_DAY,
            fineAmount,
            borrow
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// 3. GET MY BORROWED BOOKS
const getMyBorrowedBooks = async (req, res) => {
    try {
        const borrows = await Borrow.find({
            user: req.user.id
        }).populate("book", "title author isbn");

        res.status(200).json({
            count: borrows.length,
            borrows
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// 4. PAY FINE
const payFine = async (req, res) => {
    try {
        const { borrowId } = req.params;

        const borrow = await Borrow.findOne({
            _id: borrowId,
            user: req.user.id
        });

        if (!borrow) {
            return res.status(404).json({
                message: "Borrow record not found"
            });
        }

        if (borrow.status !== "returned") {
            return res.status(400).json({
                message: "Please return the book before paying the fine"
            });
        }

        if (borrow.fineAmount <= 0) {
            return res.status(400).json({
                message: "No fine to pay"
            });
        }

        if (borrow.finePaid) {
            return res.status(400).json({
                message: "Fine already paid"
            });
        }

        borrow.finePaid = true;
        borrow.finePaidDate = new Date();

        await borrow.save();

        res.status(200).json({
            message: "Fine marked as paid successfully",
            fineAmount: borrow.fineAmount,
            finePaid: borrow.finePaid,
            finePaidDate: borrow.finePaidDate
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// 5. GET MY UNPAID FINES
const getMyFines = async (req, res) => {
    try {
        const fines = await Borrow.find({
            user: req.user.id,
            fineAmount: { $gt: 0 },
            finePaid: false
        }).populate("book", "title author isbn");

        const totalFine = fines.reduce(
            (total, borrow) => total + borrow.fineAmount,
            0
        );

        res.status(200).json({
            count: fines.length,
            totalFine,
            fines
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// 6. GET ALL BORROWING RECORDS (ADMIN ONLY)
const getAllBorrows = async (req, res) => {
    try {
        const borrows = await Borrow.find()
            .populate("user", "name email role")
            .populate("book", "title author isbn");

        res.status(200).json({
            count: borrows.length,
            borrows
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// 7. GET ALL OVERDUE BOOKS (ADMIN ONLY)
const getOverdueBooks = async (req, res) => {
    try {
        const currentDate = new Date();

        const overdueRecords = await Borrow.find({
            status: "borrowed",
            dueDate: { $lt: currentDate }
        })
            .populate("user", "name email")
            .populate("book", "title author isbn");

        const overdueBooks = overdueRecords.map((borrow) => {
            const difference =
                currentDate.getTime() - borrow.dueDate.getTime();

            const overdueDays = Math.ceil(
                difference / (1000 * 60 * 60 * 24)
            );

            return {
                borrowId: borrow._id,
                student: borrow.user,
                book: borrow.book,
                borrowDate: borrow.borrowDate,
                dueDate: borrow.dueDate,
                overdueDays,
                expectedFine: overdueDays * FINE_PER_DAY
            };
        });

        const totalExpectedFine = overdueBooks.reduce(
            (total, borrow) => total + borrow.expectedFine,
            0
        );

        res.status(200).json({
            count: overdueBooks.length,
            finePerDay: FINE_PER_DAY,
            totalExpectedFine,
            overdueBooks
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

// EXPORT FUNCTIONS
module.exports = {
    borrowBook,
    returnBook,
    getMyBorrowedBooks,
    payFine,
    getMyFines,
    getAllBorrows,
    getOverdueBooks
};
