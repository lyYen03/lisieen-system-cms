const mongoose = require('mongoose');

// Hàm chuẩn hóa tiếng Việt chuẩn 100%
const createSlug = (str) => {
    return str.toLowerCase()
        .replace(/đ/g, 'd') // <--- THÊM DÒNG NÀY ĐỂ BIẾN 'đ' THÀNH 'd'
        .normalize("NFD").replace(/[\u0300-\u036f]/g, "") // Xóa dấu
        .replace(/[^a-z0-9]/g, '-') // Đổi ký tự đặc biệt thành dấu gạch ngang
        .replace(/-+/g, '-') // Xóa các dấu gạch ngang liên tiếp
        .replace(/^-|-$/g, ''); // Xóa gạch ngang ở đầu và cuối
};

const categorySchema = new mongoose.Schema({
    name: {
        type: String,
        required: true
    },
    slug: {
        type: String
    },
    status: {
        type: Boolean,
        default: true // true = Đang hiển thị, false = Đã xóa mềm
    },
    created_by: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'User' // Tham chiếu (liên kết) đến người đã tạo ra danh mục này
    },
    created_at: {
        type: Date,
        default: Date.now
    }
});

// Middleware: Tự động tạo slug từ name TRƯỚC KHI lưu
categorySchema.pre('save', async function () {
    if (this.isModified('name')) {
        this.slug = createSlug(this.name);
    }
});

module.exports = mongoose.model('Category', categorySchema);