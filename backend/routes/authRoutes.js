
const express = require('express');
const router = express.Router();

const {
    register,
    login,
    logout,
    getMembers
} = require('../controllers/authController');

const protect = require('../middleware/authMiddleware');

router.post('/register', register);
router.post('/login', login);
router.post('/logout', logout);

router.get('/members', protect, getMembers);

router.get('/me', protect, (req, res) => {
    res.status(200).json({
        message: 'Authenticated user',
        user: req.user
    });
});

module.exports = router;
