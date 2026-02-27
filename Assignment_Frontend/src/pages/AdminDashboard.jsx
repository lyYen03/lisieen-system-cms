import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { toast } from 'react-toastify';
import '../App.css'; // MỚI: Nhúng file giao diện vào đây

const AdminDashboard = () => {
    const navigate = useNavigate();
    const [users, setUsers] = useState([]);
    const [categories, setCategories] = useState([]);
    const [activeTab, setActiveTab] = useState('users');

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [modalType, setModalType] = useState('add');
    const [editingId, setEditingId] = useState(null);
    const [formData, setFormData] = useState({ uname: '', pass: '', name: '', status: true });

    const getConfig = () => ({ headers: { Authorization: `Bearer ${localStorage.getItem('token')}` } });
    const handleLogout = () => {
        localStorage.removeItem('token');
        navigate('/login');
    };
    const fetchData = async () => {
        try {
            const resUsers = await axios.get('http://localhost:8080/api/admin/users', getConfig());
            setUsers(resUsers.data);
            const resCategories = await axios.get('http://localhost:8080/api/admin/categories', getConfig());
            setCategories(resCategories.data);
        } catch (error) {
            if (error.response?.status === 401) handleLogout();
        }
    };

    useEffect(() => {
        let ignore = false; // Biến cờ hiệu để kiểm soát render dồn dập

        async function startFetching() {
            await fetchData();
            if (!ignore) {
                // Chỉ log khi dữ liệu đã thực sự được nạp vào Lisieen System
                console.log("Data synchronized successfully!");
            }
        }

        startFetching();

        return () => {
            ignore = true; // Hủy bỏ nếu người dùng chuyển trang quá nhanh
        };
    }, []); // Chạy 1 lần duy nhất khi mount



    const openModal = (type, item = null) => {
        setModalType(type);
        setIsModalOpen(true);
        if (type === 'edit' && item) {
            setEditingId(item._id);
            setFormData({ uname: item.uname || '', pass: '', name: item.name || '', status: item.status });
        } else {
            setEditingId(null);
            setFormData({ uname: '', pass: '', name: '', status: true });
        }
    };

    const closeModal = () => setIsModalOpen(false);

    const handleSubmit = async (e) => {
        e.preventDefault();
        const endpoint = activeTab === 'users' ? '/api/admin/users' : '/api/admin/categories';
        const url = modalType === 'add' ? `http://localhost:8080${endpoint}` : `http://localhost:8080${endpoint}/${editingId}`;
        const method = modalType === 'add' ? 'post' : 'put';

        let payload = activeTab === 'users'
            ? { uname: formData.uname, status: formData.status, ...(formData.pass && { pass: formData.pass }) }
            : { name: formData.name, status: formData.status };

        try {
            await axios[method](url, payload, getConfig());
            toast.success(`${modalType === 'add' ? 'Thêm mới' : 'Cập nhật'} thành công!`);
            closeModal();
            fetchData();
        } catch (error) {
            toast.error(error.response?.data?.message || "Có lỗi xảy ra!");
        }
    };

    const handleToggleStatus = async (id, type) => {
        if (window.confirm(`Xác nhận thay đổi trạng thái?`)) {
            try {
                const endpoint = type === 'users' ? '/api/admin/users' : '/api/admin/categories';
                await axios.patch(`http://localhost:8080${endpoint}/${id}/toggle`, {}, getConfig());
                toast.success("Cập nhật trạng thái thành công!");
                fetchData();
            } catch (error) { console.error("Lỗi Toggle Lisieen System:", error); toast.error("Lỗi cập nhật!"); }
        }
    };

    return (
        <div style={{ maxWidth: '1100px', margin: '40px auto', padding: '0 20px' }}>

            {/* Header Thương Hiệu */}
            <div className="admin-header">
                <h2 className="brand-title">
                    <span className="monogram-ly">LY</span>
                    Lisieen System CMS
                </h2>
                <button className="btn btn-danger" onClick={handleLogout}>Đăng Xuất</button>
            </div>

            {/* Điều hướng Tab */}
            <div style={{ marginBottom: '25px', display: 'flex', justifyContent: 'space-between' }}>
                <div>
                    <button className={`btn btn-tab ${activeTab === 'users' ? 'active' : ''}`} onClick={() => setActiveTab('users')}>
                        Thành Viên
                    </button>
                    <button className={`btn btn-tab ${activeTab === 'categories' ? 'active' : ''}`} onClick={() => setActiveTab('categories')}>
                        Danh Mục Sản Phẩm
                    </button>
                </div>
                <button className="btn btn-primary" onClick={() => openModal('add')}>
                    + Thêm mới {activeTab === 'users' ? 'User' : 'Category'}
                </button>
            </div>

            {/* Bảng Dữ Liệu */}
            <div className="table-container">
                <table className="custom-table">
                    <thead>
                        <tr>
                            <th>STT</th>
                            <th>Tên hiển thị</th>
                            {activeTab === 'categories' && <th>Slug</th>}
                            <th>Trạng thái</th>
                            <th style={{ textAlign: 'right' }}>Hành động</th>
                        </tr>
                    </thead>
                    <tbody>
                        {(activeTab === 'users' ? users : categories).map((item, index) => (
                            <tr key={item._id}>
                                <td>{index + 1}</td>
                                <td><strong>{activeTab === 'users' ? item.uname : item.name}</strong></td>
                                {activeTab === 'categories' && <td style={{ color: '#8D6E63' }}>{item.slug}</td>}
                                <td>
                                    <span className={`status-badge ${item.status ? 'status-active' : 'status-hidden'}`}>
                                        {item.status ? 'Đang hoạt động' : 'Đã khóa'}
                                    </span>
                                </td>
                                <td style={{ textAlign: 'right' }}>
                                    <button className="btn btn-edit" onClick={() => openModal('edit', item)}>Sửa</button>
                                    <button
                                        className={`btn ${item.status ? 'btn-toggle-off' : 'btn-toggle-on'}`}
                                        onClick={() => handleToggleStatus(item._id, activeTab)}>
                                        {item.status ? 'Ẩn' : 'Hiện'}
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>

            {/* Modal Nhập Liệu */}
            {isModalOpen && (
                <div className="modal-overlay">
                    <div className="modal-box">
                        <h2 style={{ color: 'var(--dark-brown)', marginTop: 0, borderBottom: '2px solid var(--border-color)', paddingBottom: '10px' }}>
                            {modalType === 'add' ? 'Thêm Mới' : 'Cập Nhật'} {activeTab === 'users' ? 'Thành Viên' : 'Danh Mục'}
                        </h2>

                        <form onSubmit={handleSubmit} style={{ marginTop: '20px' }}>
                            {activeTab === 'users' ? (
                                <>
                                    <div className="form-group">
                                        <label>Tên đăng nhập:</label>
                                        <input className="form-input" type="text" value={formData.uname} onChange={(e) => setFormData({ ...formData, uname: e.target.value })} required />
                                    </div>
                                    <div className="form-group">
                                        <label>Mật khẩu {modalType === 'edit' && '(Bỏ trống nếu giữ nguyên)'}:</label>
                                        <input className="form-input" type="password" value={formData.pass} onChange={(e) => setFormData({ ...formData, pass: e.target.value })} required={modalType === 'add'} />
                                    </div>
                                </>
                            ) : (
                                <div className="form-group">
                                    <label>Tên danh mục:</label>
                                    <input className="form-input" type="text" value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} required />
                                </div>
                            )}

                            <div className="form-group">
                                <label>Trạng thái hiển thị:</label>
                                <select className="form-input" value={formData.status} onChange={(e) => setFormData({ ...formData, status: e.target.value === 'true' })}>
                                    <option value="true">Cho phép hoạt động</option>
                                    <option value="false">Tạm khóa (Ẩn)</option>
                                </select>
                            </div>

                            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '10px', marginTop: '25px' }}>
                                <button type="button" className="btn btn-edit" onClick={closeModal}>Hủy bỏ</button>
                                <button type="submit" className="btn btn-primary">Lưu thay đổi</button>
                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default AdminDashboard;