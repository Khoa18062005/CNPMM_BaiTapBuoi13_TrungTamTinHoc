const cors = require('cors');
const env = require('./env');
const AppError = require('../utils/AppError');
const { HTTP_STATUS, ERROR_CODES } = require('./constants');

const corsOptions = {
  origin: (origin, callback) => {
    // Cho phép Postman, curl, server-to-server (không gửi header Origin)
    if (!origin || env.corsOrigins === '*') {
      return callback(null, true);
    }

    if (env.corsOrigins.includes(origin)) {
      return callback(null, true);
    }

    return callback(
      new AppError(
        `Origin "${origin}" không được phép truy cập API này`,
        HTTP_STATUS.BAD_REQUEST,
        ERROR_CODES.CORS_NOT_ALLOWED
      )
    );
  },
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'OPTIONS'],
  allowedHeaders: ['Content-Type', 'Authorization', 'Accept'],
  credentials: false,
  optionsSuccessStatus: 204,
};

module.exports = cors(corsOptions);
