import { Navigate } from 'react-router-dom';

const ProtectedRoute = ({ children }) => {
    // Lấy token từ Local Storage (Nơi lưu trữ của trình duyệt)
    const token = localStorage.getItem('token');

    // Nếu không có vé (token) -> Điều hướng ép về trang /login
    if (!token) {
        return <Navigate to="/login" replace />;
    }

    // Nếu có vé -> Cho phép render nội dung bên trong (children)
    return children;
};

export default ProtectedRoute;