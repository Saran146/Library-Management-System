
const express = require('express');
const router = express.Router();

const {
    createStudent,
    getStudents,
    getStudentById,
    updateStudent,
    deleteStudent
} = require('../controllers/studentController');

const protect = require('../middleware/authMiddleware');
const authorizeRoles = require('../middleware/roleMiddleware');

// View all students - Admin and Member
router.get('/', protect, getStudents);

// View single student - Admin and Member
router.get('/:id', protect, getStudentById);

// Create student - Admin only
router.post('/', protect, authorizeRoles('admin'), createStudent);

// Update student - Admin only
router.put('/:id', protect, authorizeRoles('admin'), updateStudent);

// Delete student - Admin only
router.delete('/:id', protect, authorizeRoles('admin'), deleteStudent);

module.exports = router;
