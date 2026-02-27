// 1. Dòng này LUÔN LUÔN nằm đầu tiên
require('dotenv').config();

const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors'); // <--- 1. THÊM DÒNG NÀY


const apiRoutes = require('./src/Routes/api');
const app = express();
app.use(cors()); // <--- 2. THÊM DÒNG NÀY (Phải nằm TRÊN các dòng app.use khác)
app.use(express.json());


// Lấy cổng từ .env, nếu không có thì dùng 8080
const PORT = process.env.PORT || 8080;

// Hàm kiểm tra trạng thái kết nối 
const dbState = [
    { value: 0, label: "Disconnected" },
    { value: 1, label: "Connected" },
    { value: 2, label: "Connecting" },
    { value: 3, label: "Disconnecting" }
];

const connection = async () => {
    try {
        // Kết nối thẳng bằng biến DB_HOST trong .env
        // (Trong chuỗi đó đã có sẵn user/pass rồi nên không cần options nữa)
        await mongoose.connect(process.env.DB_HOST);

        const state = Number(mongoose.connection.readyState);
        console.log(`>> Trạng thái Database: ${dbState.find(f => f.value === state).label}`);
    } catch (error) {
        console.log(">> ❌ Lỗi kết nối DB: ", error);
    }
}

// 3. Cấu hình req.body (QUAN TRỌNG: Phải đặt TRƯỚC các route)
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// 4. Khai báo Route
app.use('/api', apiRoutes);

// 5. Kết nối DB xong mới chạy Server (Hoặc chạy song song cũng được)
connection();

app.listen(PORT, () => {
    console.log(`>> Server is running on port ${PORT}`);
});