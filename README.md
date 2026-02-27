# 🤎 Lisieen System - Enterprise Resource Planning CMS

Hệ thống quản trị nội dung (CMS) được thiết kế riêng cho thương hiệu cá nhân **Lisieen** (Monogram: **LY**). Dự án tập trung vào trải nghiệm người dùng hiện đại và quy trình quản lý dữ liệu an toàn.

---

## ✨ Tổng quan dự án
Dự án được xây dựng phục vụ cho đồ án môn học, bao gồm đầy đủ hai phần:
- **Backend:** Xây dựng hệ thống API bảo mật cao với Node.js.
- **Frontend:** Giao diện quản trị hiện đại, tối giản với React.js.

### 🎨 Ngôn ngữ thiết kế
- **Phong cách:** Minimalist & Professional.
- **Tông màu chủ đạo:** **Earth Tones** (Beige & Brown) - Mang lại cảm giác sang trọng, ấm áp và bền vững.
- **Thương hiệu:** Tích hợp logo monogram **LY** xuyên suốt giao diện.

---

## 🚀 Công nghệ sử dụng

### Backend
- **Node.js & Express:** Xử lý logic server và xây dựng RESTful API.
- **MongoDB & Mongoose:** Cơ sở dữ liệu NoSQL và quản lý Schema.
- **JWT (JSON Web Token):** Xác thực người dùng (Authentication) qua Token.
- **Bcrypt:** Mã hóa mật khẩu bảo vệ thông tin cá nhân.



### Frontend
- **React.js:** Xây dựng giao diện người dùng đơn trang (SPA).
- **React Router:** Quản lý điều hướng và bảo vệ tuyến đường (Protected Routes).
- **Axios:** Kết nối và truyền tải dữ liệu giữa Client và Server.
- **React Toastify:** Hệ thống thông báo trạng thái (Success/Error) trực quan.

---

## 🛠 Chức năng chính
1. **Quản lý Thành viên (User Management):**
   - Đăng nhập bảo mật.
   - CRUD (Thêm, Sửa, Khóa/Mở khóa) tài khoản người dùng.
2. **Quản lý Danh mục (Category Management):**
   - CRUD danh mục sản phẩm chuyên sâu.
   - Tự động tạo **Slug** thân thiện với SEO (Ví dụ: "Điện thoại" -> "dien-thoai").
3. **Bảo mật hệ thống:**
   - **Soft Delete (Xóa mềm):** Đảm bảo an toàn dữ liệu, không xóa vĩnh viễn khỏi DB.
   - **Auth Guard:** Chặn truy cập trái phép vào trang Admin nếu không có Token hợp lệ.

---

## 📦 Hướng dẫn cài đặt và chạy thử

### 1. Cài đặt Backend
```bash
cd Assignment_Backend
npm install
node server.js
---
### 2. Cài đặt Frontend
```bash
cd Assignment_Frontend
npm install
npm run dev
👩‍💻 Thông tin sinh viên
Họ và tên: Lý Thị Yến

Thương hiệu: Lisieen

Lớp: DHHTTT18B

Trường: Đại học Công nghiệp TP.HCM (IUH)

