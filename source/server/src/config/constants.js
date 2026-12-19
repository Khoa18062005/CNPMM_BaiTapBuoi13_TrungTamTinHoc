const HTTP_STATUS = Object.freeze({
  OK: 200,
  BAD_REQUEST: 400,
  NOT_FOUND: 404,
  TOO_MANY_REQUESTS: 429,
  INTERNAL_SERVER_ERROR: 500,
});

const ERROR_CODES = Object.freeze({
  VALIDATION_ERROR: 'VALIDATION_ERROR',
  COURSE_NOT_FOUND: 'COURSE_NOT_FOUND',
  ROUTE_NOT_FOUND: 'ROUTE_NOT_FOUND',
  CORS_NOT_ALLOWED: 'CORS_NOT_ALLOWED',
  RATE_LIMIT_EXCEEDED: 'RATE_LIMIT_EXCEEDED',
  INTERNAL_ERROR: 'INTERNAL_ERROR',
});

const MESSAGES = Object.freeze({
  SERVER_RUNNING: 'Server đang hoạt động bình thường',
  CENTER_FETCHED: 'Lấy thông tin trung tâm thành công',
  COURSES_FETCHED: 'Lấy danh sách khóa học thành công',
  COURSE_FETCHED: 'Lấy thông tin chi tiết khóa học thành công',
  COURSES_SEARCHED: 'Tìm kiếm khóa học thành công',
  COURSE_NOT_FOUND: 'Không tìm thấy khóa học tương ứng',
  INVALID_COURSE_ID: 'Mã khóa học (id) phải là số nguyên dương hợp lệ',
  INVALID_STATUS_FILTER: 'Tham số lọc trạng thái mở lớp chỉ chấp nhận giá trị true hoặc false',
  MISSING_SEARCH_NAME: 'Vui lòng cung cấp từ khóa tìm kiếm qua tham số ?name=...',
  ROUTE_NOT_FOUND: 'Không tìm thấy đường dẫn API yêu cầu',
  TOO_MANY_REQUESTS: 'Quá nhiều yêu cầu từ địa chỉ IP này, vui lòng thử lại sau',
  INTERNAL_ERROR: 'Đã xảy ra lỗi hệ thống, vui lòng thử lại sau',
});

module.exports = {
  HTTP_STATUS,
  ERROR_CODES,
  MESSAGES,
};
