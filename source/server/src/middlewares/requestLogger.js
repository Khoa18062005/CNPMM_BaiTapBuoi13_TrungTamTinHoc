const morgan = require('morgan');
const env = require('../config/env');

const requestLogger = morgan(env.logFormat, {
  skip: () => env.isTest,
});

module.exports = requestLogger;
