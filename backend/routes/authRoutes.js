
const express = require('express');
const router = express.Router();

const {
    register,
    login,
    logout
} = require('../controllers/authController');

const protect = require('../middleware/authMiddleware');

// Register
router.post('/register', register);

// Login
router.post('/login', login);

// Logout
router.post('/logout', logout);

// Get logged-in user
router.get('/me', protect, (req, res) => {
    res.status(200).json({
        message: 'Authenticated user',
        user: req.user
    });
});

module.exports = router;
