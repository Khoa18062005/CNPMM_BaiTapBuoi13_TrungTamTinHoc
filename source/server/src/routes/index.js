const express = require('express');
const healthRoutes = require('./health.routes');
const centerRoutes = require('./center.routes');
const courseRoutes = require('./course.routes');
const { sendSuccess } = require('../utils/response');
const { version } = require('../../package.json');

const router = express.Router();

router.get('/', (req, res) => {
  return sendSuccess(res, {
    message: 'Chào mừng đến với API Trung tâm Đào tạo Tin học',
    data: {
      service: 'training-center-api',
      version,
      endpoints: {
        health: 'GET /health',
        center: 'GET /api/center',
        courses: 'GET /api/courses',
        openCourses: 'GET /api/courses?status=true',
        searchCourses: 'GET /api/courses/search?name=React',
        courseDetail: 'GET /api/courses/:id',
      },
    },
  });
});

router.use('/health', healthRoutes);
router.use('/api/center', centerRoutes);
router.use('/api/courses', courseRoutes);

module.exports = router;
