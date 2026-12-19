const rateLimit = require('express-rate-limit');
const env = require('./env');
const { HTTP_STATUS, ERROR_CODES, MESSAGES } = require('./constants');

const apiRateLimiter = rateLimit({
  windowMs: env.rateLimit.windowMs,
  max: env.rateLimit.max,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  skip: () => env.isTest,
  handler: (req, res) => {
    res.status(HTTP_STATUS.TOO_MANY_REQUESTS).json({
      success: false,
      error: {
        code: ERROR_CODES.RATE_LIMIT_EXCEEDED,
        message: MESSAGES.TOO_MANY_REQUESTS,
      },
    });
  },
});

module.exports = apiRateLimiter;
