import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import '../App.css';

const Login = () => {
    const [uname, setUname] = useState('');
    const [pass, setPass] = useState('');
    const navigate = useNavigate();

    const handleLogin = async (e) => {
        e.preventDefault();
        if (!uname || !pass) {
            toast.warning('Vui lòng nhập đầy đủ thông tin!');
            return;
        }

        try {
            const res = await axios.post('http://localhost:8080/api/login', { uname, pass });
            localStorage.setItem('token', res.data.token);
            toast.success('Chào mừng bạn trở lại, ' + res.data.user.uname);
            navigate('/admin');
        } catch (error) {
            toast.error(error.response?.data?.message || 'Lỗi kết nối server!');
        }
    };

    return (
        <div className="modal-overlay" style={{ backgroundColor: 'var(--bg-color)' }}>
            <div className="modal-box" style={{ width: '350px', textAlign: 'center' }}>
                <div style={{ marginBottom: '20px' }}>
                    <div className="monogram-ly" style={{ margin: '0 auto 10px' }}>LY</div>
                    <h2 style={{ color: 'var(--dark-brown)', margin: 0 }}>Lisieen System</h2>
                    <p style={{ color: '#8D6E63', fontSize: '14px' }}>Hệ thống quản trị nội dung</p>
                </div>

                <form onSubmit={handleLogin} style={{ textAlign: 'left' }}>
                    <div className="form-group">
                        <label>Tên đăng nhập</label>
                        <input
                            className="form-input"
                            type="text"
                            value={uname}
                            onChange={(e) => setUname(e.target.value)}
                            placeholder="Nhập tài khoản admin..."
                        />
                    </div>
                    <div className="form-group" style={{ marginBottom: '25px' }}>
                        <label>Mật khẩu</label>
                        <input
                            className="form-input"
                            type="password"
                            value={pass}
                            onChange={(e) => setPass(e.target.value)}
                            placeholder="Nhập mật khẩu..."
                        />
                    </div>
                    <button type="submit" className="btn btn-primary" style={{ width: '100%', padding: '12px' }}>
                        ĐĂNG NHẬP HỆ THỐNG
                    </button>
                </form>

                <div style={{ marginTop: '20px' }}>
                    <a href="/" style={{ color: '#8D6E63', fontSize: '13px', textDecoration: 'none' }}>← Quay lại trang chủ</a>
                </div>
            </div>
        </div>
    );
};

export default Login;