import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';
import '../App.css';

const PublicView = () => {
    const [users, setUsers] = useState([]);
    const [categories, setCategories] = useState([]);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [modalType, setModalType] = useState('');

    const fetchPublicData = async () => {
        try {
            const resUsers = await axios.get('http://localhost:8080/api/public/users');
            setUsers(resUsers.data);
            const resCategories = await axios.get('http://localhost:8080/api/public/categories');
            setCategories(resCategories.data);
        } catch (error) { console.error(error); }
    };

    useEffect(() => {
        let isMounted = true; // 1. Khai báo biến

        const loadData = async () => {
            // Gọi API lấy dữ liệu
            await fetchPublicData();

            // 2. SỬ DỤNG BIẾN: Chỉ báo thành công nếu component vẫn còn hiển thị
            if (isMounted) {
                console.log("Dữ liệu Lisieen System đã tải xong!");
            }
        };

        loadData();

        return () => {
            isMounted = false; // 3. Cleanup: Đánh dấu component đã bị hủy
        };
    }, []);

    const openDetails = (item, type) => {
        setSelectedItem(item);
        setModalType(type);
        setIsModalOpen(true);
    };

    return (
        <div style={{ maxWidth: '1100px', margin: '40px auto', padding: '0 20px' }}>
            <div className="admin-header">
                <h1 className="brand-title"><span className="monogram-ly">LY</span> Lisieen System</h1>
                <Link to="/login" className="btn btn-primary" style={{ textDecoration: 'none' }}>Quản Trị Viên</Link>
            </div>

            <section style={{ marginBottom: '50px' }}>
                <h2 style={{ color: 'var(--dark-brown)', borderLeft: '5px solid var(--primary-brown)', paddingLeft: '15px' }}>Danh Mục Sản Phẩm</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(250px, 1fr))', gap: '20px', marginTop: '20px' }}>
                    {categories.map(cat => (
                        <div key={cat._id} className="table-container" style={{ padding: '20px', textAlign: 'center' }}>
                            <h3 style={{ margin: '0 0 10px 0' }}>{cat.name}</h3>
                            <p style={{ color: '#8D6E63', fontSize: '14px', marginBottom: '15px' }}>slug: {cat.slug}</p>
                            <button className="btn btn-edit" onClick={() => openDetails(cat, 'category')}>Xem chi tiết</button>
                        </div>
                    ))}
                </div>
            </section>

            <section>
                <h2 style={{ color: 'var(--dark-brown)', borderLeft: '5px solid var(--primary-brown)', paddingLeft: '15px' }}>Đội Ngũ Nhân Sự</h2>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: '20px', marginTop: '20px' }}>
                    {users.map(user => (
                        <div key={user._id} className="table-container" style={{ padding: '20px', display: 'flex', alignItems: 'center', gap: '15px' }}>
                            <div className="monogram-ly" style={{ width: '35px', height: '35px', fontSize: '14px' }}>{user.uname.charAt(0).toUpperCase()}</div>
                            <strong>{user.uname}</strong>
                            <button className="btn btn-edit" style={{ marginLeft: 'auto' }} onClick={() => openDetails(user, 'user')}>Xem</button>
                        </div>
                    ))}
                </div>
            </section>

            {isModalOpen && selectedItem && (
                <div className="modal-overlay">
                    <div className="modal-box">
                        <h2 style={{ color: 'var(--dark-brown)', marginTop: 0, borderBottom: '2px solid var(--border-color)', paddingBottom: '10px' }}>Thông Tin Chi Tiết</h2>
                        <div style={{ marginTop: '20px', lineHeight: '1.8' }}>
                            {modalType === 'category' ? (
                                <>
                                    <p><strong>Tên danh mục:</strong> {selectedItem.name}</p>
                                    <p><strong>Đường dẫn tĩnh:</strong> {selectedItem.slug}</p>
                                    <p><strong>Người tạo:</strong> {selectedItem.created_by?.uname || 'Hệ thống'}</p>
                                    <p><strong>Ngày khởi tạo:</strong> {new Date(selectedItem.created_at).toLocaleDateString('vi-VN')}</p>
                                </>
                            ) : (
                                <>
                                    <p><strong>Tên nhân sự:</strong> {selectedItem.uname}</p>
                                    <p><strong>Ngày gia nhập:</strong> {new Date(selectedItem.created_at).toLocaleDateString('vi-VN')}</p>
                                    <p style={{ color: 'var(--primary-brown)', fontStyle: 'italic', fontSize: '13px' }}>* Thông tin mật khẩu và trạng thái đã được ẩn đi.</p>
                                </>
                            )}
                        </div>
                        <button className="btn btn-primary" style={{ width: '100%', marginTop: '25px' }} onClick={() => setIsModalOpen(false)}>ĐÓNG CỬA SỔ</button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PublicView;