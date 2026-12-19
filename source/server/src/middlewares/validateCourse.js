const AppError = require('../utils/AppError');
const { HTTP_STATUS, ERROR_CODES, MESSAGES } = require('../config/constants');

const parseBooleanQuery = (rawValue) => {
  const normalized = String(rawValue).trim().toLowerCase();
  if (normalized === 'true') return true;
  if (normalized === 'false') return false;
  return null;
};

const validateCourseListQuery = (req, res, next) => {
  const rawFilter =
    req.query.status !== undefined
      ? req.query.status
      : req.query.open !== undefined
        ? req.query.open
        : req.query.isOpen;

  if (rawFilter === undefined || String(rawFilter).trim() === '') {
    req.courseFilter = { status: undefined };
    return next();
  }

  const parsed = parseBooleanQuery(rawFilter);
  if (parsed === null) {
    return next(
      new AppError(
        MESSAGES.INVALID_STATUS_FILTER,
        HTTP_STATUS.BAD_REQUEST,
        ERROR_CODES.VALIDATION_ERROR,
        { received: rawFilter, allowedValues: ['true', 'false'] }
      )
    );
  }

  req.courseFilter = { status: parsed };
  return next();
};

const validateCourseIdParam = (req, res, next) => {
  const rawId = String(req.params.id || '').trim();
  if (!/^[1-9]\d*$/.test(rawId)) {
    return next(
      new AppError(
        MESSAGES.INVALID_COURSE_ID,
        HTTP_STATUS.BAD_REQUEST,
        ERROR_CODES.VALIDATION_ERROR,
        { id: req.params.id }
      )
    );
  }

  req.courseId = Number.parseInt(rawId, 10);
  return next();
};

const validateCourseSearchQuery = (req, res, next) => {
  const rawName = req.query.name;
  if (typeof rawName !== 'string' || rawName.trim().length === 0) {
    return next(
      new AppError(
        MESSAGES.MISSING_SEARCH_NAME,
        HTTP_STATUS.BAD_REQUEST,
        ERROR_CODES.VALIDATION_ERROR,
        { param: 'name' }
      )
    );
  }

  req.searchName = rawName.trim();
  return next();
};

module.exports = {
  validateCourseListQuery,
  validateCourseIdParam,
  validateCourseSearchQuery,
};
