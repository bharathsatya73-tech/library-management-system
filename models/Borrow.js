
const mongoose = require("mongoose");

const borrowSchema = new mongoose.Schema(
    {
        user: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "User",
            required: true
        },

        book: {
            type: mongoose.Schema.Types.ObjectId,
            ref: "Book",
            required: true
        },

        borrowDate: {
            type: Date,
            default: Date.now
        },

        dueDate: {
            type: Date,
            required: true
        },

        returnDate: {
            type: Date,
            default: null
        },

        status: {
            type: String,
            enum: ["borrowed", "returned"],
            default: "borrowed"
        },

        fineAmount: {
            type: Number,
            default: 0,
            min: 0
        },

        // Fine payment status
        finePaid: {
            type: Boolean,
            default: false
        },

        // Fine payment date
        finePaidDate: {
            type: Date,
            default: null
        }
    },
    {
        timestamps: true
    }
);

module.exports = mongoose.model("Borrow", borrowSchema);
