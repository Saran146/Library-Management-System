
const express = require('express');
const router = express.Router();

const protect = require('../middleware/authMiddleware');
const aiRateLimiter = require('../middleware/aiRateLimiter');
const { summarizeTask } = require('../controllers/aiController');

// AI Task Summarizer - Logged-in users only
router.post('/summarize', protect, aiRateLimiter, summarizeTask);

module.exports = router;
