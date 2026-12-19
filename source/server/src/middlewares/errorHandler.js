const env = require('../config/env');
const { HTTP_STATUS, ERROR_CODES, MESSAGES } = require('../config/constants');

const errorHandler = (err, req, res, _next) => {
  const statusCode = err.statusCode || HTTP_STATUS.INTERNAL_SERVER_ERROR;
  const code = err.code || ERROR_CODES.INTERNAL_ERROR;
  const isOperational = Boolean(err.isOperational);

  if (!isOperational && !env.isTest) {
    console.error('[Unhandled Error]', err);
  }

  const errorBody = {
    code,
    message: isOperational || !env.isProduction ? err.message : MESSAGES.INTERNAL_ERROR,
  };

  if (err.details) {
    errorBody.details = err.details;
  }

  if (!env.isProduction && !env.isTest && err.stack) {
    errorBody.stack = err.stack;
  }

  return res.status(statusCode).json({
    success: false,
    message: errorBody.message,
    error: errorBody,
  });
};

module.exports = errorHandler;
