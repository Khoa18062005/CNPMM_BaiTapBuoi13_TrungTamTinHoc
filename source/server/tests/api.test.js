process.env.NODE_ENV = 'test';

const { describe, it } = require('node:test');
const assert = require('node:assert/strict');
const request = require('supertest');
const app = require('../src/app');
const courses = require('../src/data/courses.data');

describe('Training Center Backend API', () => {
  describe('Chức năng 1: GET /health', () => {
    it('trả về 200 và thông báo server đang hoạt động', async () => {
      const res = await request(app).get('/health');
      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.equal(res.body.data.status, 'OK');
      assert.equal(typeof res.body.data.uptime, 'number');
      assert.ok(res.body.data.timestamp);
    });
  });

  describe('Chức năng 2: GET /api/center', () => {
    it('trả về đầy đủ thông tin trung tâm (tên, địa chỉ, SĐT, email)', async () => {
      const res = await request(app).get('/api/center');
      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.ok(res.body.data.name);
      assert.ok(res.body.data.address);
      assert.ok(res.body.data.phone);
      assert.ok(res.body.data.email);
    });
  });

  describe('Chức năng 3: GET /api/courses', () => {
    it('trả về toàn bộ danh sách khóa học với đầy đủ 6 thuộc tính', async () => {
      const res = await request(app).get('/api/courses');
      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.equal(res.body.data.length, courses.length);
      assert.equal(res.body.meta.total, courses.length);

      for (const course of res.body.data) {
        assert.equal(typeof course.id, 'number');
        assert.equal(typeof course.courseName, 'string');
        assert.equal(typeof course.duration, 'number');
        assert.equal(typeof course.tuition, 'number');
        assert.equal(typeof course.description, 'string');
        assert.equal(typeof course.status, 'boolean');
      }
    });

    it('chỉ trả về các khóa học đang mở khi truyền ?status=true', async () => {
      const res = await request(app).get('/api/courses?status=true');
      const expectedCount = courses.filter((c) => c.status === true).length;

      assert.equal(res.status, 200);
      assert.equal(res.body.data.length, expectedCount);
      assert.ok(res.body.data.every((c) => c.status === true));
      assert.deepEqual(res.body.meta.filter, { status: true });
    });

    it('hỗ trợ bí danh ?open=true để lọc khóa học đang mở', async () => {
      const res = await request(app).get('/api/courses?open=true');
      const expectedCount = courses.filter((c) => c.status === true).length;

      assert.equal(res.status, 200);
      assert.equal(res.body.data.length, expectedCount);
      assert.ok(res.body.data.every((c) => c.status === true));
    });

    it('trả về các khóa học đang đóng khi truyền ?status=false', async () => {
      const res = await request(app).get('/api/courses?status=false');
      const expectedCount = courses.filter((c) => c.status === false).length;

      assert.equal(res.status, 200);
      assert.equal(res.body.data.length, expectedCount);
      assert.ok(res.body.data.every((c) => c.status === false));
    });

    it('trả về 400 nếu tham số lọc status không hợp lệ', async () => {
      const res = await request(app).get('/api/courses?status=abc');
      assert.equal(res.status, 400);
      assert.equal(res.body.success, false);
      assert.equal(res.body.error.code, 'VALIDATION_ERROR');
    });
  });

  describe('Chức năng 4: GET /api/courses/:id', () => {
    it('trả về thông tin chi tiết khi khóa học tồn tại', async () => {
      const res = await request(app).get('/api/courses/1');
      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.equal(res.body.data.id, 1);
      assert.equal(res.body.data.courseName, courses[0].courseName);
    });

    it('trả về 404 kèm thông báo phù hợp khi không tìm thấy khóa học', async () => {
      const res = await request(app).get('/api/courses/999');
      assert.equal(res.status, 404);
      assert.equal(res.body.success, false);
      assert.equal(res.body.error.code, 'COURSE_NOT_FOUND');
      assert.ok(res.body.message.includes('999'));
    });

    it('trả về 400 khi mã khóa học không phải số nguyên dương', async () => {
      const res = await request(app).get('/api/courses/abc');
      assert.equal(res.status, 400);
      assert.equal(res.body.success, false);
      assert.equal(res.body.error.code, 'VALIDATION_ERROR');
    });
  });

  describe('Chức năng 5: GET /api/courses/search?name=...', () => {
    it('tìm kiếm khóa học theo tên không phân biệt chữ hoa/thường', async () => {
      const resUpper = await request(app).get('/api/courses/search?name=REACT');
      const resLower = await request(app).get('/api/courses/search?name=react');
      const resMixed = await request(app).get('/api/courses/search?name=React');

      assert.equal(resUpper.status, 200);
      assert.equal(resLower.status, 200);
      assert.equal(resMixed.status, 200);
      assert.ok(resMixed.body.data.length >= 2);
      assert.deepEqual(resUpper.body.data, resLower.body.data);
      assert.deepEqual(resLower.body.data, resMixed.body.data);
    });

    it('trả về mảng rỗng khi không có khóa học nào khớp từ khóa', async () => {
      const res = await request(app).get('/api/courses/search?name=KhongTonTaiXYZ');
      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.deepEqual(res.body.data, []);
      assert.equal(res.body.meta.total, 0);
    });

    it('trả về 400 khi thiếu tham số name', async () => {
      const res = await request(app).get('/api/courses/search');
      assert.equal(res.status, 400);
      assert.equal(res.body.success, false);
      assert.equal(res.body.error.code, 'VALIDATION_ERROR');
    });
  });

  describe('Route không tồn tại & Root endpoint', () => {
    it('GET / trả về danh sách các endpoint', async () => {
      const res = await request(app).get('/');
      assert.equal(res.status, 200);
      assert.equal(res.body.success, true);
      assert.ok(res.body.data.endpoints);
    });

    it('trả về 404 JSON chuẩn cho route không tồn tại', async () => {
      const res = await request(app).get('/api/khong-ton-tai');
      assert.equal(res.status, 404);
      assert.equal(res.body.success, false);
      assert.equal(res.body.error.code, 'ROUTE_NOT_FOUND');
    });
  });
});
