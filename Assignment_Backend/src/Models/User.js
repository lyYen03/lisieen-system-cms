const mongoose = require('mongoose');
const bcrypt = require('bcrypt');

const userSchema = new mongoose.Schema({
    uname: {
        type: String,
        required: true,
        unique: true // Yêu cầu: Tên đăng nhập không được trùng
    },
    pass: {
        type: String,
        required: true
    },
    status: {
        type: Boolean,
        default: true // true = Active (Hoạt động), false = Inactive (Bị ẩn)
    },
    created_at: {
        type: Date,
        default: Date.now
    }
});

// Middleware: Tự động băm (hash) mật khẩu TRƯỚC KHI lưu vào Database
userSchema.pre('save', async function () {
    // Nếu mật khẩu không bị thay đổi thì dừng hàm lại (không làm gì cả)
    if (!this.isModified('pass')) return;

    // Băm mật khẩu với độ khó là 10
    const salt = await bcrypt.genSalt(10);
    this.pass = await bcrypt.hash(this.pass, salt);
});

module.exports = mongoose.model('User', userSchema);