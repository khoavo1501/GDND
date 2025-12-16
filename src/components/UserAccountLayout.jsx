import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  LayoutDashboard, ShoppingBag, Heart, User, MapPin, 
  Gift, Lock, LogOut, ChevronRight, Settings, BarChart3
} from 'lucide-react';
import { useAuth } from '../contexts/AuthContext';

const UserAccountLayout = ({ children }) => {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { 
      id: 'dashboard', 
      label: 'Tổng quan', 
      icon: LayoutDashboard, 
      path: '/account',
      description: 'Thông tin tài khoản'
    },
    { 
      id: 'statistics', 
      label: 'Thống kê mua hàng', 
      icon: BarChart3, 
      path: '/account/statistics',
      description: 'Xem chi tiêu & đơn hàng',
      badge: 'Mới'
    },
    { 
      id: 'orders', 
      label: 'Đơn hàng của tôi', 
      icon: ShoppingBag, 
      path: '/account/orders',
      description: 'Theo dõi đơn hàng'
    },
    { 
      id: 'favorites', 
      label: 'Sản phẩm yêu thích', 
      icon: Heart, 
      path: '/account/favorites',
      description: 'Danh sách yêu thích'
    },
    { 
      id: 'profile', 
      label: 'Thông tin cá nhân', 
      icon: User, 
      path: '/account/profile',
      description: 'Chỉnh sửa hồ sơ'
    },
    { 
      id: 'addresses', 
      label: 'Địa chỉ giao hàng', 
      icon: MapPin, 
      path: '/account/addresses',
      description: 'Quản lý địa chỉ'
    },
    { 
      id: 'vouchers', 
      label: 'Voucher của tôi', 
      icon: Gift, 
      path: '/account/vouchers',
      description: 'Mã giảm giá'
    },
    { 
      id: 'security', 
      label: 'Bảo mật', 
      icon: Lock, 
      path: '/account/security',
      description: 'Đổi mật khẩu'
    },
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isActive = (path) => location.pathname === path;

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-6">
          <Link to="/" className="hover:text-primary-500">Trang chủ</Link>
          <ChevronRight className="w-4 h-4" />
          <span className="text-gray-900 dark:text-white font-medium">Tài khoản</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar */}
          <aside className="lg:col-span-1">
            {/* User Info Card */}
            <div className="card p-6 mb-6">
              <div className="flex items-center space-x-3 mb-4">
                <img 
                  src={user?.avatar} 
                  alt={user?.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-primary-500"
                />
                <div>
                  <h3 className="font-bold text-lg">{user?.name}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">{user?.email}</p>
                </div>
              </div>
              <Link 
                to="/account/profile" 
                className="btn-outline w-full text-sm flex items-center justify-center space-x-2"
              >
                <Settings className="w-4 h-4" />
                <span>Chỉnh sửa hồ sơ</span>
              </Link>
            </div>

            {/* Menu */}
            <div className="card p-3 mb-6">
              <nav className="space-y-1">
                {menuItems.map((item) => (
                  <Link
                    key={item.id}
                    to={item.path}
                    className={`flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                      isActive(item.path)
                        ? 'bg-primary-500 text-white shadow-lg'
                        : 'hover:bg-gray-100 dark:hover:bg-gray-800'
                    }`}
                  >
                    <item.icon className="w-5 h-5 flex-shrink-0" />
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-sm truncate">{item.label}</span>
                        {item.badge && !isActive(item.path) && (
                          <span className="ml-2 px-2 py-0.5 bg-secondary-500 text-white text-xs font-bold rounded-full">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      {!isActive(item.path) && (
                        <p className="text-xs text-gray-500 dark:text-gray-400 truncate">
                          {item.description}
                        </p>
                      )}
                    </div>
                    <ChevronRight className={`w-4 h-4 flex-shrink-0 ${isActive(item.path) ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'}`} />
                  </Link>
                ))}
              </nav>
            </div>

            {/* Logout */}
            <button
              onClick={handleLogout}
              className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors font-medium"
            >
              <LogOut className="w-5 h-5" />
              <span>Đăng xuất</span>
            </button>
          </aside>

          {/* Main Content */}
          <main className="lg:col-span-3">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
};

export default UserAccountLayout;
