const courses = require('../data/courses.data');
const AppError = require('../utils/AppError');
const { HTTP_STATUS, ERROR_CODES, MESSAGES } = require('../config/constants');

const getAllCourses = ({ status } = {}) => {
  if (typeof status === 'boolean') {
    return courses.filter((course) => course.status === status);
  }
  return [...courses];
};

const getCourseById = (id) => {
  const course = courses.find((item) => item.id === id);
  if (!course) {
    throw new AppError(
      `${MESSAGES.COURSE_NOT_FOUND} (id = ${id})`,
      HTTP_STATUS.NOT_FOUND,
      ERROR_CODES.COURSE_NOT_FOUND,
      { id }
    );
  }
  return { ...course };
};

const searchCoursesByName = (keyword) => {
  const normalizedKeyword = keyword.toLowerCase();
  return courses.filter((course) => course.courseName.toLowerCase().includes(normalizedKeyword));
};

module.exports = {
  getAllCourses,
  getCourseById,
  searchCoursesByName,
};
