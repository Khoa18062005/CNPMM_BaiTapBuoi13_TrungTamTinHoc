const AppError = require('../utils/AppError');
const { HTTP_STATUS, ERROR_CODES, MESSAGES } = require('../config/constants');

const notFoundHandler = (req, res, next) => {
  next(
    new AppError(
      `${MESSAGES.ROUTE_NOT_FOUND}: ${req.method} ${req.originalUrl}`,
      HTTP_STATUS.NOT_FOUND,
      ERROR_CODES.ROUTE_NOT_FOUND
    )
  );
};

module.exports = notFoundHandler;
