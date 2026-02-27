const Item = require('../Models/Item');

// Chức năng 1: Lấy danh sách Item
const getItems = async (req, res) => {
    try {
        const items = await Item.find(); // Lấy tất cả dữ liệu từ DB
        return res.status(200).json(items); // Trả về JSON (Quan trọng!)
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

const createItem = async (req, res) => {
    try {
        console.log("Dữ liệu nhận được:", req.body); // Log ra để kiểm tra
        // Lệnh này tương đương: INSERT INTO Users VALUES (...)
        const newItems = await Item.create(req.body);

        res.status(201).json(newItems);
    } catch (error) {
        res.status(500).json(error);
    }
}

const deleteItem = async (req, res) => {
    try {
        const { id } = req.params; // Lấy ID từ trên đường dẫn URL
        console.log("Đang xóa ID:", id); // Log ra để kiểm tra

        // Lệnh xóa trong Mongoose
        await Item.findByIdAndDelete(id);

        return res.status(200).json({ message: "Đã xóa thành công!" });
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

const updateItem = async (req, res) => {
    try {
        const { id } = req.params; // Lấy ID từ URL
        const data = req.body; // Lấy dữ liệu mới từ Form gửi lên

        console.log("Đang sửa ID:", id, "với dữ liệu:", data);

        // Lệnh sửa của Mongoose: Tìm theo ID và cập nhật data mới
        // { new: true } nghĩa là trả về món hàng ĐÃ sửa (thay vì món cũ)
        const updatedItem = await Item.findByIdAndUpdate(id, data, { new: true });

        return res.status(200).json(updatedItem);
    } catch (error) {
        return res.status(500).json({ message: error.message });
    }
}

module.exports = {
    getItems, createItem, deleteItem, updateItem
}