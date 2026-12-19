const express = require('express');
const courseController = require('../controllers/course.controller');
const {
  validateCourseListQuery,
  validateCourseIdParam,
  validateCourseSearchQuery,
} = require('../middlewares/validateCourse');

const router = express.Router();

// Quan trọng: khai báo /search TRƯỚC /:id để tránh Express khớp "search" vào :id
// GET /api/courses/search?name=React
router.get('/search', validateCourseSearchQuery, courseController.searchCourses);

// GET /api/courses (hỗ trợ lọc ?status=true hoặc ?open=true)
router.get('/', validateCourseListQuery, courseController.getCourses);

// GET /api/courses/:id
router.get('/:id', validateCourseIdParam, courseController.getCourseDetail);

module.exports = router;
