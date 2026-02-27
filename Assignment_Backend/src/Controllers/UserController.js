const User = require('../Models/User');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

// 1. API ĐĂNG NHẬP
const login = async (req, res) => {
    try {
        const { uname, pass } = req.body;

        // B1: Tìm xem có tên đăng nhập này trong CSDL không
        const user = await User.findOne({ uname: uname });
        if (!user) {
            return res.status(404).json({ message: "Sai tên đăng nhập!" });
        }

        // B2: Kiểm tra xem tài khoản có đang bị Ẩn/Khóa không
        if (user.status === false || user.status === '0') {
            return res.status(403).json({ message: "Tài khoản đã bị khóa!" });
        }

        // B3: So sánh mật khẩu người dùng gõ với mật khẩu đã băm trong CSDL
        const isMatch = await bcrypt.compare(pass, user.pass);
        if (!isMatch) {
            return res.status(400).json({ message: "Sai mật khẩu!" });
        }

        // B4: Mật khẩu đúng -> Tạo Token (Cấp vé)
        const token = jwt.sign(
            { id: user._id, uname: user.uname }, // Thông tin nhét vào vé
            process.env.JWT_SECRET,              // Chữ ký bảo mật
            { expiresIn: '1d' }                  // Vé có hạn 1 ngày
        );

        // Trả về vé và thông tin user (TUYỆT ĐỐI KHÔNG TRẢ VỀ pass)
        return res.status(200).json({
            message: "Đăng nhập thành công!",
            token: token,
            user: {
                _id: user._id,
                uname: user.uname,
                status: user.status
            }
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// 2. API TẠO MỚI USER (Dùng để nạp dữ liệu test hoặc Admin tạo)
const createUser = async (req, res) => {
    try {
        const { uname, pass, status } = req.body;

        // Kiểm tra xem tên đăng nhập (uname) đã bị ai xài chưa
        const checkUser = await User.findOne({ uname: uname });
        if (checkUser) {
            return res.status(400).json({ message: "Tên đăng nhập đã tồn tại!" });
        }

        // Tạo User mới (Mật khẩu sẽ tự động bị băm nhờ cái Middleware ở bài trước)
        const newUser = new User({ uname, pass, status });
        await newUser.save();

        return res.status(201).json({
            message: "Tạo tài khoản thành công!",
            user: { uname: newUser.uname, status: newUser.status } // Không trả pass
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// 3. Lấy danh sách User (PUBLIC) - Chỉ lấy status: true, ẩn pass
const getPublicUsers = async (req, res) => {
    try {
        // .select('-pass') nghĩa là lấy tất cả ngoại trừ trường pass
        const users = await User.find({ status: true }).select('-pass -status');
        return res.status(200).json(users);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// 4. Lấy danh sách User (PRIVATE) - Lấy tất cả, ẩn pass
const getPrivateUsers = async (req, res) => {
    try {
        const users = await User.find().select('-pass');
        return res.status(200).json(users);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// 5. Cập nhật thông tin User (SỬA)
const updateUser = async (req, res) => {
    try {
        const { id } = req.params;
        const { uname, pass } = req.body;

        const user = await User.findById(id);
        if (!user) return res.status(404).json({ message: "Không tìm thấy người dùng!" });

        // Cập nhật trường mới (nếu người dùng có nhập)
        if (uname) user.uname = uname;
        if (pass) user.pass = pass; // Middleware pre('save') sẽ tự động băm lại mật khẩu này

        await user.save();

        return res.status(200).json({
            message: "Cập nhật thành công!",
            user: { _id: user._id, uname: user.uname, status: user.status }
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

// 6. Xóa mềm (ẨN / HIỆN)
const toggleUserStatus = async (req, res) => {
    try {
        const { id } = req.params;
        const user = await User.findById(id);
        if (!user) return res.status(404).json({ message: "Không tìm thấy người dùng!" });

        // Đảo ngược trạng thái: Đang true -> false, đang false -> true
        user.status = !user.status;
        await user.save();

        const statusName = user.status ? "Hiện" : "Ẩn";
        return res.status(200).json({
            message: `Đã ${statusName} tài khoản thành công!`,
            status: user.status
        });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
};

module.exports = {
    login,
    createUser,
    getPublicUsers,
    getPrivateUsers,
    updateUser,
    toggleUserStatus
};