const courseService = require('../services/course.service');
const { MESSAGES } = require('../config/constants');
const { sendSuccess } = require('../utils/response');

const getCourses = (req, res) => {
  const { status } = req.courseFilter;
  const items = courseService.getAllCourses({ status });

  return sendSuccess(res, {
    message: MESSAGES.COURSES_FETCHED,
    data: items,
    meta: {
      total: items.length,
      filter: status === undefined ? { status: 'all' } : { status },
    },
  });
};

const getCourseDetail = (req, res, next) => {
  try {
    const course = courseService.getCourseById(req.courseId);
    return sendSuccess(res, {
      message: MESSAGES.COURSE_FETCHED,
      data: course,
    });
  } catch (err) {
    return next(err);
  }
};

const searchCourses = (req, res) => {
  const keyword = req.searchName;
  const items = courseService.searchCoursesByName(keyword);

  return sendSuccess(res, {
    message:
      items.length > 0
        ? MESSAGES.COURSES_SEARCHED
        : `Không có khóa học nào khớp với từ khóa "${keyword}"`,
    data: items,
    meta: {
      keyword,
      total: items.length,
    },
  });
};

module.exports = {
  getCourses,
  getCourseDetail,
  searchCourses,
};
