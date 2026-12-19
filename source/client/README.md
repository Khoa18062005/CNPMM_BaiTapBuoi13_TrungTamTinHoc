# Training Center Client (React + Vite)

Giao diện web React + Vite cho **Trung tâm Đào tạo Tin học TechNova Academy**, kết nối đầy đủ 5 API của Backend (`server/`).

## Tính năng kết nối API

- `GET /health` — Thanh trạng thái Server trực tiếp trên Header kèm thời gian hoạt động (uptime) và nút làm mới.
- `GET /api/center` — Bảng thông tin trung tâm (tên, địa chỉ, số điện thoại, email, giờ làm việc).
- `GET /api/courses` & `GET /api/courses?status=true` — Danh mục khóa học với bộ lọc `Tất cả` / `Đang mở lớp` / `Tạm đóng`.
- `GET /api/courses/:id` — Panel trượt hiển thị chi tiết khóa học, hỗ trợ tra cứu theo ID và hiển thị lỗi `404`/`400` rõ ràng.
- `GET /api/courses/search?name=...` — Tìm kiếm theo tên khóa học không phân biệt chữ hoa/thường ngay trên trang chính.

## Cài đặt & chạy Local

```bash
cd "Buổi 13/source/client"
cp .env.example .env   # (nếu chưa có .env)
npm install
npm run dev
```

Mặc định `.env` kết nối trực tiếp tới Backend trên Render (`https://cnpmm-baitapbuoi13-trungtamtinhoc.onrender.com`). Để chuyển sang Backend local (`http://localhost:3000`), chỉ cần đặt `VITE_API_BASE_URL=` (rỗng) để dùng Vite proxy trong `vite.config.js`.

## Build Production

```bash
npm run build
npm run preview
```
