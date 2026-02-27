const express = require('express');
const router = express.Router();

const UserController = require('../Controllers/UserController');
const CategoryController = require('../Controllers/CategoryController');
const authMiddleware = require('../Middlewares/auth');

// ==========================================
// KHU VỰC PUBLIC (Không cần Token)
// ==========================================
router.post('/login', UserController.login);
router.post('/users', UserController.createUser);

// Danh sách Public (Chỉ hiện cái đang Active)
router.get('/public/users', UserController.getPublicUsers);
router.get('/public/categories', CategoryController.getPublicCategories);

// ==========================================
// KHU VỰC PRIVATE (Bắt buộc phải có Token)
// ==========================================
router.get('/admin/users', authMiddleware, UserController.getPrivateUsers);
router.get('/admin/categories', authMiddleware, CategoryController.getPrivateCategories);
router.post('/admin/categories', authMiddleware, CategoryController.createCategory);
router.post('/admin/users', authMiddleware, UserController.createUser);

// CÁC ROUTE MỚI THÊM VÀO ĐÂY:
// Sửa (PUT)
router.put('/admin/users/:id', authMiddleware, UserController.updateUser);
router.put('/admin/categories/:id', authMiddleware, CategoryController.updateCategory);

// Ẩn/Hiện - Xóa mềm (PATCH - Dùng patch vì ta chỉ cập nhật 1 trường nhỏ là status)
router.patch('/admin/users/:id/toggle', authMiddleware, UserController.toggleUserStatus);
router.patch('/admin/categories/:id/toggle', authMiddleware, CategoryController.toggleCategoryStatus);

module.exports = router;