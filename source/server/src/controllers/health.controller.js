const env = require('../config/env');
const { MESSAGES } = require('../config/constants');
const { sendSuccess } = require('../utils/response');
const { version } = require('../../package.json');

const getHealthStatus = (req, res) => {
  return sendSuccess(res, {
    message: MESSAGES.SERVER_RUNNING,
    data: {
      status: 'OK',
      uptime: Math.floor(process.uptime()),
      timestamp: new Date().toISOString(),
      environment: env.nodeEnv,
      version,
    },
  });
};

module.exports = {
  getHealthStatus,
};
