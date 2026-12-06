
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

const protect = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');

const upload = require('../middleware/uploadMiddleware');

// View All Books - Admin and Member
router.get('/', protect, getBooks);

// View Single Book - Admin and Member
router.get('/:id', protect, getBookById);

// Create Book - Admin only
router.post('/', protect, authorizeRoles('admin'), createBook);

// Upload Book Cover - Admin only
router.post(
    '/:id/cover',
    protect,
    authorizeRoles('admin'),
    upload.single('coverImage'),
    uploadBookCover
);

// Update Book - Admin only
router.put('/:id', protect, authorizeRoles('admin'), updateBook);

// Delete Book - Admin only
router.delete('/:id', protect, authorizeRoles('admin'), deleteBook);

module.exports = router;