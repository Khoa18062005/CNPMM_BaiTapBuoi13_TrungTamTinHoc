<div align="center">

# TechNova Academy — Training Center Web Platform

**Ứng dụng Full-Stack quản lý & tra cứu thông tin Trung tâm Đào tạo Tin học**  
*Bài tập Buổi 13 — Môn Công nghệ Phần mềm Mới*

[![Node.js](https://img.shields.io/badge/Node.js-%3E%3D20-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![Express](https://img.shields.io/badge/Express-4.21-000000?style=for-the-badge&logo=express&logoColor=white)](https://expressjs.com/)
[![React](https://img.shields.io/badge/React-19-149ECA?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vite.dev/)
[![Render](https://img.shields.io/badge/Backend-Render-46E3B7?style=for-the-badge&logo=render&logoColor=000000)](https://cnpmm-baitapbuoi13-trungtamtinhoc.onrender.com/health)
[![Vercel](https://img.shields.io/badge/Frontend-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://cnpmm-bai-tap-buoi13-trung-tam-tin.vercel.app)

[Xem Demo Trực Tuyến](https://cnpmm-bai-tap-buoi13-trung-tam-tin.vercel.app) · [API Live (Render)](https://cnpmm-baitapbuoi13-trungtamtinhoc.onrender.com) · [Health Check](https://cnpmm-baitapbuoi13-trungtamtinhoc.onrender.com/health) · [Báo lỗi / Góp ý](https://github.com/Khoa18062005/CNPMM_BaiTapBuoi13_TrungTamTinHoc/issues)

</div>

---

## Mục lục

1. [Tổng quan dự án](#1-tổng-quan-dự-án)
2. [Đường dẫn triển khai (Live URLs)](#2-đường-dẫn-triển-khai-live-urls)
3. [Kiến trúc hệ thống](#3-kiến-trúc-hệ-thống)
4. [Tính năng chính](#4-tính-năng-chính)
5. [Công nghệ sử dụng](#5-công-nghệ-sử-dụng)
6. [Cấu trúc thư mục](#6-cấu-trúc-thư-mục)
7. [Tài liệu REST API](#7-tài-liệu-rest-api)
8. [Hướng dẫn cài đặt & chạy Local](#8-hướng-dẫn-cài-đặt--chạy-local)
9. [Kiểm thử & Chất lượng mã nguồn](#9-kiểm-thử--chất-lượng-mã-nguồn)
10. [Cấu hình triển khai (Render & Vercel)](#10-cấu-hình-triển-khai-render--vercel)
11. [Tác giả](#11-tác-giả)

---

## 1. Tổng quan dự án

**TechNova Academy** là ứng dụng web Full-Stack được thiết kế theo kiến trúc tách biệt **Backend REST API (Node.js + Express)** và **Frontend SPA (React + Vite)** nhằm cung cấp thông tin chính thức của trung tâm đào tạo tin học cùng danh mục các khóa học lập trình đang tổ chức.

Dự án tập trung vào **chất lượng kiến trúc và khả năng triển khai thực tế (Production-Ready)**:
- **Backend** tổ chức phân lớp rõ ràng (`routes` → `middlewares` → `controllers` → `services` → `data`), tích hợp bảo mật HTTP (`helmet`), kiểm soát CORS, giới hạn tốc độ truy cập (`express-rate-limit`), chuẩn hóa phản hồi JSON, xử lý lỗi tập trung (`400` / `404` / `500`), ghi log (`morgan`) và tắt máy chủ an toàn (*graceful shutdown*).
- **Frontend** sử dụng giao diện sáng hiện đại, tối ưu trải nghiệm tra cứu với thanh trạng thái máy chủ trực tiếp, tìm kiếm tức thời không phân biệt chữ hoa/thường, bộ lọc trạng thái mở lớp và panel trượt xem chi tiết khóa học.
- Toàn bộ hệ thống được triển khai công khai trên Internet (**Render** cho Backend, **Vercel** cho Frontend) và kiểm thử đầy đủ bằng **Node Test Runner + Supertest** cũng như **Postman**.

---

## 2. Đường dẫn triển khai (Live URLs)

| Thành phần | Nền tảng | Đường dẫn |
| --- | --- | --- |
| **Frontend Web App** | Vercel | https://cnpmm-bai-tap-buoi13-trung-tam-tin.vercel.app |
| **Backend REST API** | Render | https://cnpmm-baitapbuoi13-trungtamtinhoc.onrender.com |
| **Health Check Endpoint** | Render | https://cnpmm-baitapbuoi13-trungtamtinhoc.onrender.com/health |
| **Mã nguồn (Repository)** | GitHub | https://github.com/Khoa18062005/CNPMM_BaiTapBuoi13_TrungTamTinHoc |

> **Lưu ý về Render Free Tier:** Dịch vụ gói miễn phí có thể tạm ngủ sau ~15 phút không có truy cập; yêu cầu đầu tiên sẽ mất khoảng 20–45 giây để khởi động lại máy chủ, các yêu cầu tiếp theo phản hồi ~200–300 ms.

---

## 3. Kiến trúc hệ thống

```mermaid
flowchart LR
    U["Người dùng / Trình duyệt"] --> FE["Frontend React + Vite\n(Vercel)"]
    PM["Postman / API Client"] --> BE

    FE -- "HTTPS REST (JSON)" --> BE["Backend Node.js + Express\n(Render Web Service)"]

    subgraph Server["Kiến trúc phân lớp Backend (source/server)"]
        BE --> MW["Security · CORS · Rate Limit · Logger"]
        MW --> RT["Routes & Input Validators"]
        RT --> CT["Controllers"]
        CT --> SV["Services"]
        SV --> DT["In-Memory Data\n(center.data.js & courses.data.js)"]
        RT -. "400 / 404 / 500" .-> EH["Centralized Error Handler"]
    end
```

---

## 4. Tính năng chính

### Backend API (`source/server`)
- **Kiểm tra trạng thái máy chủ (`GET /health`)**: Trả về trạng thái `OK`, thời gian hoạt động (`uptime`), `timestamp`, `environment` và phiên bản ứng dụng.
- **Thông tin trung tâm (`GET /api/center`)**: Cung cấp tên trung tâm, địa chỉ, số điện thoại, email, website và khung giờ làm việc.
- **Danh sách & lọc khóa học (`GET /api/courses`)**: Hiển thị toàn bộ khóa học với đầy đủ 6 thuộc tính; hỗ trợ lọc khóa học đang mở/đóng qua `?status=true` / `?status=false` (kèm bí danh `?open=true`, `?isOpen=true`).
- **Chi tiết khóa học (`GET /api/courses/:id`)**: Trả về thông tin chi tiết theo `id`, xử lý rõ ràng `404 Not Found` khi không tồn tại và `400 Bad Request` khi `id` sai định dạng.
- **Tìm kiếm khóa học (`GET /api/courses/search?name=...`)**: Tìm kiếm theo tên khóa học không phân biệt chữ hoa và chữ thường; định nghĩa route `/search` trước `/:id` để tránh xung đột định tuyến.

### Frontend Web App (`source/client`)
- **Thanh trạng thái Server trực tiếp**: Tự động gọi `GET /health`, hiển thị trạng thái hoạt động & uptime theo thời gian thực kèm nút làm mới.
- **Hồ sơ trung tâm trực quan**: Tải trực tiếp từ `GET /api/center`, hỗ trợ bấm gọi điện (`tel:`) và gửi email (`mailto:`).
- **Tìm kiếm tức thời & từ khóa gợi ý**: Debounce mượt mà kết nối `GET /api/courses/search?name=...`, tích hợp nút chọn nhanh (`React`, `Node.js`, `Python`, `SQL`, `DevOps`).
- **Danh mục khóa học & bộ lọc trạng thái**: Lọc nhanh `Tất cả khóa học`, `Đang mở lớp`, `Tạm đóng` và ô `Tra mã ID` trực tiếp.
- **Panel trượt chi tiết khóa học**: Tải dữ liệu từ `GET /api/courses/:id`, hỗ trợ phím `Esc`, kèm các nút thử nhanh (`ID #1`, `ID #2`, `ID #5`, `ID #999 (404)`) để minh họa đầy đủ trạng thái thành công và xử lý lỗi.

---

## 5. Công nghệ sử dụng

| Lớp | Công nghệ & Thư viện |
| --- | --- |
| **Backend Core** | Node.js (>= 20), Express 4, CommonJS |
| **Bảo mật & Middleware** | `helmet`, `cors`, `express-rate-limit`, `morgan`, `dotenv` |
| **Frontend Core** | React 19, Vite 6, Lucide React, CSS Custom Properties (Design Tokens) |
| **Kiểm thử & Chất lượng** | Node Built-in Test Runner (`node --test`), `supertest`, ESLint 9, Prettier 3, Postman |
| **Triển khai (Deploy)** | GitHub, Render (Web Service), Vercel (Static SPA) |

---

## 6. Cấu trúc thư mục

```text
CNPMM_BaiTapBuoi13_TrungTamTinHoc/
├── document/
│   └── BTTRIENKHAIWEB.pdf                # Tài liệu yêu cầu bài tập
└── source/
    ├── server/                           # Backend REST API (Node.js + Express)
    │   ├── .env.example                  # Mẫu biến môi trường
    │   ├── .nvmrc                        # Khóa phiên bản Node.js
    │   ├── render.yaml                   # Blueprint cấu hình deploy Render
    │   ├── eslint.config.js              # Cấu hình ESLint
    │   ├── .prettierrc                   # Cấu hình Prettier
    │   ├── package.json
    │   ├── tests/
    │   │   └── api.test.js               # 15 integration test cases (node --test + supertest)
    │   └── src/
    │       ├── server.js                 # Entry point & graceful shutdown
    │       ├── app.js                    # Khởi tạo Express, middlewares & routes
    │       ├── config/                   # env.js, cors.js, rateLimit.js, constants.js
    │       ├── data/                     # center.data.js, courses.data.js
    │       ├── middlewares/              # security, requestLogger, validateCourse, notFound, errorHandler
    │       ├── services/                 # center.service.js, course.service.js
    │       ├── controllers/              # health, center, course
    │       ├── routes/                   # index, health, center, course
    │       └── utils/                    # AppError.js, response.js
    └── client/                           # Frontend SPA (React + Vite)
        ├── .env.example                  # Mẫu biến môi trường Frontend
        ├── vite.config.js                # Alias @ & dev proxy tới localhost:3000
        ├── vercel.json                   # Cấu hình SPA rewrite trên Vercel
        ├── eslint.config.js
        ├── .prettierrc
        ├── package.json
        ├── public/
        │   └── favicon.svg
        └── src/
            ├── main.jsx
            ├── App.jsx
            ├── config/                   # env.js
            ├── services/                 # httpClient, healthService, centerService, courseService
            ├── hooks/                    # useCenterPortal.js
            ├── utils/                    # format.js (VND, thời lượng, uptime)
            ├── components/               # TopBar, HeroWorkbench, CourseCatalog, CourseDetailDrawer, Footer
            └── styles/                   # tokens.css, global.css, app.css
```

---

## 7. Tài liệu REST API

**Base URL (Production):** `https://cnpmm-baitapbuoi13-trungtamtinhoc.onrender.com`

### Danh sách Endpoints

| Method | Endpoint | Mô tả | Mã phản hồi |
| :---: | --- | --- | :---: |
| `GET` | `/` | Tổng quan dịch vụ và danh sách endpoint | `200` |
| `GET` | `/health` | Kiểm tra trạng thái hoạt động của máy chủ | `200` |
| `GET` | `/api/center` | Lấy thông tin trung tâm đào tạo | `200` |
| `GET` | `/api/courses` | Lấy toàn bộ danh sách khóa học | `200` |
| `GET` | `/api/courses?status=true` | Lọc danh sách các khóa học đang mở lớp | `200`, `400` |
| `GET` | `/api/courses/:id` | Xem chi tiết khóa học theo mã `id` | `200`, `400`, `404` |
| `GET` | `/api/courses/search?name=React` | Tìm kiếm khóa học theo tên (không phân biệt hoa/thường) | `200`, `400` |

### Cấu trúc đối tượng Khóa học (`Course`)

| Thuộc tính | Kiểu dữ liệu | Mô tả |
| --- | --- | --- |
| `id` | `Number` | Mã khóa học (số nguyên dương) |
| `courseName` | `String` | Tên khóa học |
| `duration` | `Number` | Thời lượng đào tạo (giờ) |
| `tuition` | `Number` | Học phí (VNĐ) |
| `description` | `String` | Mô tả chi tiết khóa học |
| `status` | `Boolean` | Trạng thái mở lớp (`true`: đang mở, `false`: tạm đóng) |

### Mẫu phản hồi JSON

<details>
<summary><strong>GET /health — 200 OK</strong></summary>

```json
{
  "success": true,
  "message": "Server đang hoạt động bình thường",
  "data": {
    "status": "OK",
    "uptime": 847,
    "timestamp": "2026-12-19T02:08:03.739Z",
    "environment": "production",
    "version": "1.0.0"
  }
}
```
</details>

<details>
<summary><strong>GET /api/courses/1 — 200 OK</strong></summary>

```json
{
  "success": true,
  "message": "Lấy thông tin chi tiết khóa học thành công",
  "data": {
    "id": 1,
    "courseName": "Lập trình ReactJS từ cơ bản đến nâng cao",
    "duration": 48,
    "tuition": 4500000,
    "description": "Xây dựng giao diện SPA hiện đại với React Hooks, React Router, quản lý state và tích hợp REST API.",
    "status": true
  }
}
```
</details>

<details>
<summary><strong>GET /api/courses/999 — 404 Not Found</strong></summary>

```json
{
  "success": false,
  "message": "Không tìm thấy khóa học tương ứng (id = 999)",
  "error": {
    "code": "COURSE_NOT_FOUND",
    "message": "Không tìm thấy khóa học tương ứng (id = 999)",
    "details": {
      "id": 999
    }
  }
}
```
</details>

<details>
<summary><strong>GET /api/courses/abc — 400 Bad Request</strong></summary>

```json
{
  "success": false,
  "message": "Mã khóa học (id) phải là số nguyên dương hợp lệ",
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Mã khóa học (id) phải là số nguyên dương hợp lệ",
    "details": {
      "id": "abc"
    }
  }
}
```
</details>

---

## 8. Hướng dẫn cài đặt & chạy Local

### Yêu cầu môi trường
- **Node.js** `>= 20.x`
- **npm** `>= 10.x`

### 1. Clone dự án

```bash
git clone https://github.com/Khoa18062005/CNPMM_BaiTapBuoi13_TrungTamTinHoc.git
cd CNPMM_BaiTapBuoi13_TrungTamTinHoc
```

### 2. Khởi chạy Backend (`source/server`)

```bash
cd source/server
cp .env.example .env
npm install
npm run dev
```

Backend chạy mặc định tại `http://localhost:3000`.

### 3. Khởi chạy Frontend (`source/client`)

Mở một cửa sổ terminal mới:

```bash
cd source/client
cp .env.example .env
npm install
npm run dev
```

Frontend chạy mặc định tại `http://localhost:5173`.  
*(Để Frontend gọi về Backend local thay vì Render, đặt `VITE_API_BASE_URL=` trống trong `source/client/.env` để sử dụng Vite proxy.)*

### Biến môi trường

| Dự án | Biến | Giá trị mẫu | Mô tả |
| --- | --- | --- | --- |
| `server` | `NODE_ENV` | `production` | Môi trường vận hành (`development` / `production`) |
| `server` | `PORT` | `3000` | Cổng lắng nghe (Render tự cấp khi deploy) |
| `server` | `CORS_ORIGIN` | `*` | Origin được phép gọi API (hoặc danh sách ngăn cách bởi dấu phẩy) |
| `server` | `LOG_FORMAT` | `combined` | Định dạng log HTTP của `morgan` |
| `client` | `VITE_API_BASE_URL` | `https://cnpmm-baitapbuoi13-trungtamtinhoc.onrender.com` | Địa chỉ gốc của Backend API |
| `client` | `VITE_API_TIMEOUT_MS` | `25000` | Thời gian chờ tối đa mỗi request (ms) |

---

## 9. Kiểm thử & Chất lượng mã nguồn

### Backend (`source/server`)
```bash
npm test              # Chạy 15/15 integration tests (node --test + supertest)
npm run lint          # Kiểm tra quy chuẩn mã nguồn bằng ESLint
npm run format:check  # Kiểm tra định dạng mã nguồn bằng Prettier
```

### Frontend (`source/client`)
```bash
npm run lint          # Kiểm tra ESLint (React Hooks & Refresh rules)
npm run format:check  # Kiểm tra định dạng Prettier
npm run build         # Biên dịch bản production tối ưu (dist/)
```

### Kiểm thử trên Internet bằng Postman
- Toàn bộ **12 kịch bản kiểm thử** (bao gồm 5 chức năng chính, kiểm thử lọc trạng thái, tìm kiếm không phân biệt hoa/thường và các trường hợp lỗi `400`/`404`) đã được chạy trực tiếp trên URL Render thật với kết quả **12/12 PASS (24/24 assertions)**.

---

## 10. Cấu hình triển khai (Render & Vercel)

| Thông số | Backend (Render Web Service) | Frontend (Vercel Project) |
| --- | --- | --- |
| **Root Directory** | `source/server` | `source/client` |
| **Runtime / Preset** | `Node` | `Vite` |
| **Build Command** | `npm install` | `npm run build` |
| **Start / Output** | `npm start` | `dist` |
| **Health Check Path** | `/health` | — |
| **Env Variables** | `NODE_ENV`, `CORS_ORIGIN`, `LOG_FORMAT` | `VITE_API_BASE_URL`, `VITE_API_TIMEOUT_MS` |

---

## 11. Tác giả

- **Sinh viên thực hiện:** Nguyễn Quốc Khoa
- **Mã số sinh viên:** `23110116`
- **Đơn vị:** Khoa Công nghệ Thông tin — Trường Đại học Công nghệ Kỹ thuật TP.HCM
- **GitHub:** [@Khoa18062005](https://github.com/Khoa18062005)
