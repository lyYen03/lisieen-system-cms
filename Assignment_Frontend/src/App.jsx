import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';

// Import các trang (Tạm thời nó sẽ báo lỗi đỏ vì mình chưa viết code cho mấy file này, không sao cả)
import PublicView from './pages/PublicView';
import Login from './pages/Login';
import AdminDashboard from './pages/AdminDashboard';
import ProtectedRoute from './components/ProtectedRoute';

function App() {
  return (
    <Router>
      {/* Khung thông báo góc màn hình */}
      <ToastContainer position="top-right" autoClose={2000} />

      <Routes>
        {/* 1. Tuyến đường Khách (Public) */}
        <Route path="/" element={<PublicView />} />

        {/* 2. Tuyến đường Đăng nhập */}
        <Route path="/login" element={<Login />} />

        {/* 3. Tuyến đường Quản trị (Private) - Bị bọc bởi ProtectedRoute */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute>
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Bắt lỗi gõ sai link -> Đẩy về trang chủ */}
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </Router>
  );
}

export default App;