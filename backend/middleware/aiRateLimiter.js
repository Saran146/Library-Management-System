
const rateLimit = require('express-rate-limit');

const aiRateLimiter = rateLimit({
    windowMs: 60 * 1000,
    limit: 10,
    standardHeaders: 'draft-7',
    legacyHeaders: false,
    message: {
        message: 'Too many AI messages. Please try again after one minute.'
    }
});

module.exports = aiRateLimiter;
