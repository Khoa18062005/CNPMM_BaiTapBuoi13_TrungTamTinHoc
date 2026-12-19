const centerService = require('../services/center.service');
const { MESSAGES } = require('../config/constants');
const { sendSuccess } = require('../utils/response');

const getCenter = (req, res) => {
  const center = centerService.getCenterInfo();
  return sendSuccess(res, {
    message: MESSAGES.CENTER_FETCHED,
    data: center,
  });
};

module.exports = {
  getCenter,
};
