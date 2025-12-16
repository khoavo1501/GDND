import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { CartProvider } from './contexts/CartContext';
import { ThemeProvider } from './contexts/ThemeContext';
import Layout from './components/Layout';
import UserAccountLayout from './components/UserAccountLayout';

// Pages
import HomePage from './pages/HomePage';
import CategoryPage from './pages/CategoryPage';
import ProductDetailPage from './pages/ProductDetailPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import CartPage from './pages/CartPage';
import CheckoutPage from './pages/CheckoutPage';
import OrderSuccessPage from './pages/OrderSuccessPage';
import AdminDashboard from './pages/AdminDashboard';
import UserStatisticsPage from './pages/UserStatisticsPage';
import UserAccountPage from './pages/UserAccountPage';

// Protected Route Component
const ProtectedRoute = ({ children, adminOnly = false }) => {
  const { isAuthenticated, user, loading } = useAuth();

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="spinner"></div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" />;
  }

  if (adminOnly && user?.role !== 'admin') {
    return <Navigate to="/" />;
  }

  return children;
};

function App() {
  return (
    <Router>
      <ThemeProvider>
        <AuthProvider>
          <CartProvider>
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Layout><HomePage /></Layout>} />
              <Route path="/category/:categoryId" element={<Layout><CategoryPage /></Layout>} />
              <Route path="/product/:slug" element={<Layout><ProductDetailPage /></Layout>} />
              <Route path="/login" element={<LoginPage />} />
              <Route path="/register" element={<RegisterPage />} />
              <Route path="/cart" element={<Layout><CartPage /></Layout>} />
              
              {/* Protected Routes */}
              <Route 
                path="/checkout" 
                element={
                  <ProtectedRoute>
                    <Layout><CheckoutPage /></Layout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/order-success/:orderId" 
                element={
                  <ProtectedRoute>
                    <Layout><OrderSuccessPage /></Layout>
                  </ProtectedRoute>
                } 
              />
              
              {/* User Account Routes */}
              <Route 
                path="/account" 
                element={
                  <ProtectedRoute>
                    <UserAccountLayout><UserAccountPage /></UserAccountLayout>
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/account/statistics" 
                element={
                  <ProtectedRoute>
                    <UserAccountLayout><UserStatisticsPage /></UserAccountLayout>
                  </ProtectedRoute>
                } 
              />

              {/* Admin Routes */}
              <Route 
                path="/admin" 
                element={
                  <ProtectedRoute adminOnly>
                    <AdminDashboard />
                  </ProtectedRoute>
                } 
              />
              <Route 
                path="/admin/*" 
                element={
                  <ProtectedRoute adminOnly>
                    <AdminDashboard />
                  </ProtectedRoute>
                } 
              />

              {/* Catch all */}
              <Route 
                path="*" 
                element={
                  <Layout>
                    <div className="min-h-screen flex items-center justify-center">
                      <div className="text-center">
                        <h1 className="text-6xl font-bold text-gray-300 mb-4">404</h1>
                        <h2 className="text-2xl font-bold mb-4">Trang không tồn tại</h2>
                        <a href="/" className="btn-primary">Về trang chủ</a>
                      </div>
                    </div>
                  </Layout>
                } 
              />
            </Routes>
          </CartProvider>
        </AuthProvider>
      </ThemeProvider>
    </Router>
  );
}

export default App;
