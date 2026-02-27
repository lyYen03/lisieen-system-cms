const Category = require('../Models/Category');

const createCategory = async (req, res) => {
    try {
        const { name, status } = req.body;

        // Lưu ý: Slug sẽ được tự động tạo nhờ Middleware trong file Model Category.js
        // created_by được lấy tự động từ req.user.id (do authMiddleware truyền sang)
        const newCategory = new Category({
            name: name,
            status: status,
            created_by: req.user.id
        });

        await newCategory.save();

        return res.status(201).json({
            message: "Tạo danh mục thành công!",
            category: newCategory
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// 2. Lấy danh sách Category (PUBLIC) - Chỉ lấy status: true
const getPublicCategories = async (req, res) => {
    try {
        // Ẩn trường status đi (-status)
        const categories = await Category.find({ status: true })
            .populate('created_by', 'uname')
            .select('-status');
        return res.status(200).json(categories);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// 3. Lấy danh sách Category (PRIVATE) - Lấy tất cả
const getPrivateCategories = async (req, res) => {
    try {
        const categories = await Category.find().populate('created_by', 'uname');
        return res.status(200).json(categories);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// 4. Cập nhật Category (SỬA)
const updateCategory = async (req, res) => {
    try {
        const { id } = req.params;
        const { name } = req.body;

        const category = await Category.findById(id);
        if (!category) return res.status(404).json({ message: "Không tìm thấy danh mục!" });

        if (name) category.name = name; // Middleware pre('save') sẽ tự động tạo lại slug mới

        await category.save();
        return res.status(200).json({ message: "Cập nhật danh mục thành công!", category });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// 5. Xóa mềm (ẨN / HIỆN)
const toggleCategoryStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const category = await Category.findById(id);
        if (!category) return res.status(404).json({ message: "Không tìm thấy danh mục!" });

        // Đảo ngược trạng thái
        category.status = !category.status;
        await category.save();

        const statusName = category.status ? "Hiện" : "Ẩn";
        return res.status(200).json({
            message: `Đã ${statusName} danh mục thành công!`,
            status: category.status
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

module.exports = {
    createCategory,
    getPublicCategories,
    getPrivateCategories,
    updateCategory,
    toggleCategoryStatus
};