import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './features/admin/auth/Login';
import LoggedOut from './features/admin/auth/LoggedOut'; // 1. Import komponennya
import AdminLayout from './components/shared/AdminLayout';
import ProductManagement from './features/admin/dashboard/ProductManagement';
import ProductForm from './features/admin/products/ProductForm';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/admin/login" element={<Login />} />
        
        {}
        <Route path="/admin/logged-out" element={<LoggedOut />} />
        
        {}
        <Route path="/admin/dashboard" element={<AdminLayout><ProductManagement /></AdminLayout>} />
        
        {}
        <Route path="/admin/products/new" element={<AdminLayout><ProductForm /></AdminLayout>} />
        <Route path="/admin/products/edit/:id" element={<AdminLayout><ProductForm /></AdminLayout>} />
        
        <Route path="*" element={<Navigate to="/admin/login" />} />
      </Routes>
    </Router>
  );
}

export default App;