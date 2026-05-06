import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Login } from './pages/Login';
import { Register } from './pages/Register';
import { ForgotPassword } from './pages/ForgotPassword';
import { ResetPassword } from './pages/ResetPassword';
import { Dashboard } from './pages/Dashboard';
import { Products } from './pages/Products';
import { Customers } from './pages/Customers';
import { Billing } from './pages/Billing';
import { Settings } from './pages/Settings';
import { Landing } from './pages/Landing';
import { MyInquiries } from './pages/MyInquiries';
import { DashboardLayout } from './components/layout/DashboardLayout';
import { useAuth } from './context/AuthContext';

function App() {
  const { user } = useAuth();

  return (
    <BrowserRouter>
      <Toaster position="top-right" />
      <Routes>
        <Route 
          path="/login" 
          element={user ? <Navigate to="/dashboard" replace /> : <Login />} 
        />
        <Route 
          path="/register" 
          element={user ? <Navigate to="/dashboard" replace /> : <Register />} 
        />
        <Route path="/forgot-password" element={<ForgotPassword />} />
        <Route path="/reset-password/:token" element={<ResetPassword />} />
        <Route 
          path="/dashboard" 
          element={
            <DashboardLayout>
              <Dashboard />
            </DashboardLayout>
          } 
        />
        {/* Redirect root to Landing */}
        <Route 
          path="/" 
          element={<Landing />} 
        />
        {/* Admin/Staff Only Routes */}
        <Route path="/products" element={user?.role !== 'customer' ? <DashboardLayout><Products /></DashboardLayout> : <Navigate to="/dashboard" replace />} />
        <Route path="/billing" element={user?.role !== 'customer' ? <DashboardLayout><Billing /></DashboardLayout> : <Navigate to="/dashboard" replace />} />
        <Route path="/customers" element={user?.role !== 'customer' ? <DashboardLayout><Customers /></DashboardLayout> : <Navigate to="/dashboard" replace />} />
        
        {/* Shared Routes */}
        <Route path="/settings" element={<DashboardLayout><Settings /></DashboardLayout>} />
        
        {/* Customer Only Mock Routes */}
        <Route path="/my-inquiries" element={user?.role === 'customer' ? <DashboardLayout><MyInquiries /></DashboardLayout> : <Navigate to="/dashboard" replace />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
