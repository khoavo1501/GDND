import { Link } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { ShoppingBag, Heart, MapPin, TrendingUp, Package, BarChart3 } from 'lucide-react';

const UserAccountPage = () => {
  const { user } = useAuth();

  const quickStats = [
    { 
      id: 1, 
      label: 'Đơn hàng', 
      value: '24', 
      icon: ShoppingBag, 
      color: 'blue',
      link: '/account/orders'
    },
    { 
      id: 2, 
      label: 'Yêu thích', 
      value: '12', 
      icon: Heart, 
      color: 'pink',
      link: '/account/favorites'
    },
    { 
      id: 3, 
      label: 'Địa chỉ', 
      value: '3', 
      icon: MapPin, 
      color: 'green',
      link: '/account/addresses'
    },
    { 
      id: 4, 
      label: 'Tổng chi tiêu', 
      value: '45.2M', 
      icon: TrendingUp, 
      color: 'purple',
      link: '/account/statistics'
    },
  ];

  const recentActivity = [
    {
      id: 1,
      type: 'order',
      title: 'Đơn hàng #ORD-12345',
      description: 'Đơn hàng đã được giao thành công',
      time: '2 giờ trước',
      icon: Package,
      color: 'green',
      link: '/account/orders'
    },
    {
      id: 2,
      type: 'favorite',
      title: 'Yêu thích mới',
      description: 'Bạn đã thêm 3 sản phẩm vào danh sách yêu thích',
      time: '1 ngày trước',
      icon: Heart,
      color: 'pink',
      link: '/account/favorites'
    },
    {
      id: 3,
      type: 'stats',
      title: 'Thống kê mới',
      description: 'Xem báo cáo chi tiêu tháng này',
      time: '2 ngày trước',
      icon: BarChart3,
      color: 'blue',
      link: '/account/statistics'
    },
  ];

  const quickActions = [
    {
      id: 1,
      title: 'Xem thống kê',
      description: 'Chi tiết chi tiêu & đơn hàng',
      icon: BarChart3,
      color: 'blue',
      link: '/account/statistics',
      featured: true
    },
    {
      id: 2,
      title: 'Theo dõi đơn hàng',
      description: 'Kiểm tra tình trạng đơn hàng',
      icon: Package,
      color: 'green',
      link: '/account/orders'
    },
    {
      id: 3,
      title: 'Sản phẩm yêu thích',
      description: 'Danh sách sản phẩm đã lưu',
      icon: Heart,
      color: 'pink',
      link: '/account/favorites'
    },
  ];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="card p-6 bg-gradient-to-r from-primary-500 to-primary-600 text-white">
        <h1 className="text-3xl font-bold mb-2">Xin chào, {user?.name}! 👋</h1>
        <p className="text-primary-100">
          Chào mừng bạn trở lại với K-Shop. Quản lý tài khoản và đơn hàng của bạn tại đây.
        </p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {quickStats.map((stat) => (
          <Link
            key={stat.id}
            to={stat.link}
            className={`card p-6 hover:shadow-xl transition-all transform hover:-translate-y-1 bg-${stat.color}-50 dark:bg-${stat.color}-900/20 border-${stat.color}-200 dark:border-${stat.color}-800`}
          >
            <div className="flex items-center justify-between mb-3">
              <stat.icon className={`w-8 h-8 text-${stat.color}-600 dark:text-${stat.color}-400`} />
            </div>
            <div className={`text-3xl font-bold mb-1 text-${stat.color}-600 dark:text-${stat.color}-400`}>
              {stat.value}
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</div>
          </Link>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="card p-6">
        <h2 className="text-xl font-bold mb-4">Thao tác nhanh</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {quickActions.map((action) => (
            <Link
              key={action.id}
              to={action.link}
              className={`p-5 border-2 rounded-xl hover:shadow-lg transition-all transform hover:-translate-y-1 ${
                action.featured
                  ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20'
                  : 'border-gray-200 dark:border-gray-700 hover:border-primary-300 dark:hover:border-primary-600'
              }`}
            >
              <div className={`w-12 h-12 rounded-lg flex items-center justify-center mb-4 ${
                action.color === 'blue' ? 'bg-blue-100 dark:bg-blue-900/30' :
                action.color === 'green' ? 'bg-green-100 dark:bg-green-900/30' :
                'bg-pink-100 dark:bg-pink-900/30'
              }`}>
                <action.icon className={`w-6 h-6 ${
                  action.color === 'blue' ? 'text-blue-600 dark:text-blue-400' :
                  action.color === 'green' ? 'text-green-600 dark:text-green-400' :
                  'text-pink-600 dark:text-pink-400'
                }`} />
              </div>
              <h3 className="font-bold text-lg mb-1 flex items-center">
                {action.title}
                {action.featured && (
                  <span className="ml-2 px-2 py-0.5 bg-secondary-500 text-white text-xs font-bold rounded-full">
                    Mới
                  </span>
                )}
              </h3>
              <p className="text-sm text-gray-600 dark:text-gray-400">{action.description}</p>
            </Link>
          ))}
        </div>
      </div>

      {/* Recent Activity */}
      <div className="card p-6">
        <h2 className="text-xl font-bold mb-4">Hoạt động gần đây</h2>
        <div className="space-y-3">
          {recentActivity.map((activity) => (
            <Link
              key={activity.id}
              to={activity.link}
              className="flex items-start space-x-4 p-4 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors"
            >
              <div className={`w-10 h-10 rounded-full flex items-center justify-center flex-shrink-0 ${
                activity.color === 'green' ? 'bg-green-100 dark:bg-green-900/30' :
                activity.color === 'pink' ? 'bg-pink-100 dark:bg-pink-900/30' :
                'bg-blue-100 dark:bg-blue-900/30'
              }`}>
                <activity.icon className={`w-5 h-5 ${
                  activity.color === 'green' ? 'text-green-600 dark:text-green-400' :
                  activity.color === 'pink' ? 'text-pink-600 dark:text-pink-400' :
                  'text-blue-600 dark:text-blue-400'
                }`} />
              </div>
              <div className="flex-1 min-w-0">
                <h3 className="font-semibold mb-1">{activity.title}</h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">{activity.description}</p>
              </div>
              <div className="text-xs text-gray-500 dark:text-gray-500 flex-shrink-0">
                {activity.time}
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

export default UserAccountPage;
