
const express = require('express');
const router = express.Router();

const {
    createBook,
    getBooks,
    getBookById,
    updateBook,
    deleteBook,
    uploadBookCover
} = require('../controllers/bookController');

const upload = require('../middleware/uploadMiddleware');

// Create Book
router.post('/', createBook);

// Get All Books
router.get('/', getBooks);

// Upload Book Cover Image
router.post('/:id/cover', upload.single('coverImage'), uploadBookCover);

// Get Single Book
router.get('/:id', getBookById);

// Update Book
router.put('/:id', updateBook);

// Delete Book
router.delete('/:id', deleteBook);

module.exports = router;
