const User = require("../models/Users");
const Book = require("../models/Book");
const Borrow = require("../models/Borrow");

// GET DASHBOARD STATISTICS (ADMIN ONLY)
const getDashboardStats = async (req, res) => {
    try {
        const [
            totalUsers,
            totalBooks,
            availableCopies,
            totalBorrowedBooks,
            totalReturnedBooks,
            totalOverdueBooks,
            finesCollected
        ] = await Promise.all([
            User.countDocuments(),

            Book.countDocuments(),

            Book.aggregate([
                {
                    $group: {
                        _id: null,
                        total: { $sum: "$availableCopies" }
                    }
                }
            ]),

            Borrow.countDocuments({
                status: "borrowed"
            }),

            Borrow.countDocuments({
                status: "returned"
            }),

            Borrow.countDocuments({
                status: "borrowed",
                dueDate: { $lt: new Date() }
            }),

            Borrow.aggregate([
                {
                    $match: {
                        finePaid: true
                    }
                },
                {
                    $group: {
                        _id: null,
                        total: { $sum: "$fineAmount" }
                    }
                }
            ])
        ]);

        res.status(200).json({
            message: "Dashboard statistics fetched successfully",
            dashboard: {
                totalUsers,
                totalBooks,
                availableCopies: availableCopies[0]?.total || 0,
                totalBorrowedBooks,
                totalReturnedBooks,
                totalOverdueBooks,
                finesCollected: finesCollected[0]?.total || 0
            }
        });

    } catch (error) {
        res.status(500).json({
            message: error.message
        });
    }
};

module.exports = {
    getDashboardStats
};