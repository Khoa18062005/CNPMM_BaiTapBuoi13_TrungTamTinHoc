const { HTTP_STATUS } = require('../config/constants');

const sendSuccess = (
  res,
  { message, data = null, meta = undefined, statusCode = HTTP_STATUS.OK }
) => {
  const payload = {
    success: true,
    message,
    data,
  };

  if (meta !== undefined) {
    payload.meta = meta;
  }

  return res.status(statusCode).json(payload);
};

module.exports = {
  sendSuccess,
};
