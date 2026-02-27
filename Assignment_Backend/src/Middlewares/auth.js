const jwt = require('jsonwebtoken');

const authMiddleware = (req, res, next) => {
    try {
        // Lấy token từ header của Request (thường có dạng: "Bearer <token>")
        const authHeader = req.headers.authorization;
        if (!authHeader || !authHeader.startsWith('Bearer ')) {
            return res.status(401).json({ message: "Bạn chưa đăng nhập (Không có Token)!" });
        }

        // Cắt bỏ chữ "Bearer " để lấy đúng cái mã token
        const token = authHeader.split(' ')[1];

        // Giải mã token xem có hợp lệ không
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // NẾU HỢP LỆ: Lưu thông tin user (id, uname) vào req để các hàm sau xài ké
        req.user = decoded;

        // Cho phép đi tiếp qua cửa
        next();
    } catch (error) {
        return res.status(401).json({ message: "Token không hợp lệ hoặc đã hết hạn!" });
    }
};

module.exports = authMiddleware;