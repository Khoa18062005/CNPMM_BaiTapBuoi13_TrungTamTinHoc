# Training Center Backend API (Buổi 13)

Ứng dụng Backend xây dựng bằng **Node.js + Express** cung cấp thông tin trung tâm đào tạo tin học và danh sách các khóa học (lưu dữ liệu in-memory, sẵn sàng triển khai lên **Render**).

## 1. Cấu trúc thư mục

```text
server/
├── .env.example
├── .gitignore
├── .nvmrc
├── .prettierrc
├── eslint.config.js
├── render.yaml
├── package.json
├── docs/
│   └── Buoi13_TrainingCenter.postman_collection.json
├── tests/
│   └── api.test.js
└── src/
    ├── server.js
    ├── app.js
    ├── config/          # env, cors, rateLimit, constants
    ├── data/            # center.data.js, courses.data.js
    ├── middlewares/     # security, requestLogger, validateCourse, notFound, errorHandler
    ├── utils/           # AppError, response
    ├── services/        # center.service.js, course.service.js
    ├── controllers/     # health, center, course
    └── routes/          # index, health, center, course
```

## 2. Cài đặt & chạy Local

```bash
cd server
cp .env.example .env   # (nếu chưa có .env)
npm install
npm run dev            # Chạy dev với auto-reload (node --watch)
# hoặc
npm start              # Chạy production
```

Server mặc định lắng nghe tại `http://localhost:3000`.

## 3. Các lệnh kiểm tra chất lượng

```bash
npm test               # Chạy toàn bộ unit/integration tests
npm run lint           # Kiểm tra cú pháp bằng ESLint
npm run format:check   # Kiểm tra định dạng bằng Prettier
```

## 4. Danh sách API Endpoints

| Chức năng | Method & Endpoint | Mô tả |
| --- | --- | --- |
| Tổng quan API | `GET /` | Trả về thông tin dịch vụ và danh sách endpoint |
| 1. Kiểm tra trạng thái Server | `GET /health` | Trả về trạng thái hoạt động, uptime, timestamp |
| 2. Lấy thông tin trung tâm | `GET /api/center` | Trả về tên, địa chỉ, SĐT, email liên hệ |
| 3. Danh sách khóa học | `GET /api/courses` | Trả về toàn bộ khóa học; hỗ trợ lọc `?status=true` (hoặc `?open=true`) |
| 4. Xem chi tiết khóa học | `GET /api/courses/:id` | Trả về chi tiết khóa học theo `id`, trả `404` nếu không tồn tại |
| 5. Tìm kiếm khóa học | `GET /api/courses/search?name=React` | Tìm theo tên khóa học không phân biệt chữ hoa/thường |

## 5. Kiểm thử bằng Postman

1. Mở Postman -> **Import** file `docs/Buoi13_TrainingCenter.postman_collection.json`.
2. Khi test local: giữ biến `baseUrl = http://localhost:3000`.
3. Sau khi deploy Render: đổi biến `baseUrl = https://<ten-service-cua-ban>.onrender.com` và chạy lại toàn bộ collection.

## 6. Triển khai lên Render

1. Đẩy mã nguồn lên GitHub.
2. Đăng nhập [Render](https://render.com) -> **New +** -> **Web Service** -> kết nối repository GitHub.
3. Cấu hình trên Render:
   - **Root Directory**: `server` *(nếu repo chứa cả `client/` và `server/`; bỏ trống nếu repo chỉ chứa thư mục `server`)*
   - **Runtime**: `Node`
   - **Build Command**: `npm install`
   - **Start Command**: `npm start`
   - **Health Check Path**: `/health`
4. Thêm Environment Variables trên Render:
   - `NODE_ENV=production`
   - `CORS_ORIGIN=*` *(hoặc domain frontend React của bạn khi deploy client)*
   - `LOG_FORMAT=combined`
5. Nhấn **Create Web Service** và kiểm tra các endpoint trên URL Render vừa tạo.
