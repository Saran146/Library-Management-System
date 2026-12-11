
const express = require('express');
const router = express.Router();

const {
    issueBook,
    getAllIssues,
    getMyIssues,
    returnBook,
    markFinePaid
} = require('../controllers/issueController');

const protect = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');

// Member - View own issued books
router.get('/my', protect, authorizeRoles('member'), getMyIssues);

// Admin - View all issue records
router.get('/', protect, authorizeRoles('admin'), getAllIssues);

// Admin - Issue a book
router.post('/', protect, authorizeRoles('admin'), issueBook);

// Admin - Return a book
router.put('/:id/return', protect, authorizeRoles('admin'), returnBook);

// Admin - Mark fine as paid
router.put('/:id/pay-fine', protect, authorizeRoles('admin'), markFinePaid);

module.exports = router;
