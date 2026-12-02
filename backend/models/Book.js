
const mongoose = require('mongoose');

const bookSchema = new mongoose.Schema({
    bookId: {
        type: String,
        required: true,
        unique: true,
        trim: true
    },
    bookName: {
        type: String,
        required: true,
        trim: true
    },
    author: {
        type: String,
        required: true,
        trim: true
    },
    category: {
        type: String,
        required: true,
        trim: true
    },
    quantity: {
        type: Number,
        required: true,
        min: 1
    },
    price: {
        type: Number,
        required: true,
        min: 1
    },
    coverImageUrl: {
        type: String,
        default: null
    }
}, { timestamps: true });

module.exports = mongoose.model('Book', bookSchema);
