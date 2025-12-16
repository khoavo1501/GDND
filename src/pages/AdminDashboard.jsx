import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  LayoutDashboard, Package, ShoppingBag, Users, TrendingUp, TrendingDown,
  Search, Download, Eye, Edit, Trash2, ChevronDown, Menu, X, LogOut,
  Settings, Bell
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { orders, orderStatuses, statistics } from '../data/orders';
import { formatCurrency, formatDate } from '../utils/helpers';
import { useAuth } from '../contexts/AuthContext';

const AdminDashboard = () => {
  const [activeMenu, setActiveMenu] = useState('overview');
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const menuItems = [
    { id: 'overview', label: 'Tổng quan', icon: LayoutDashboard },
    { id: 'orders', label: 'Đơn hàng', icon: ShoppingBag },
    { id: 'products', label: 'Sản phẩm', icon: Package },
    { id: 'customers', label: 'Khách hàng', icon: Users },
  ];

  const COLORS = ['#3b82f6', '#f97316', '#10b981', '#ef4444', '#8b5cf6'];

  const filteredOrders = orders.filter(order => {
    const matchesSearch = order.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         order.customerName.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || order.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full bg-white dark:bg-gray-800 border-r border-gray-200 dark:border-gray-700 z-40 transition-transform duration-300 ${sidebarOpen ? 'w-64' : 'w-0 -translate-x-full md:w-20'}`}>
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="p-6 border-b border-gray-200 dark:border-gray-700">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
                K
              </div>
              {sidebarOpen && <span className="text-xl font-bold">K-Shop Admin</span>}
            </Link>
          </div>

          {/* Menu */}
          <nav className="flex-1 p-4 space-y-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => setActiveMenu(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                  activeMenu === item.id
                    ? 'bg-primary-500 text-white'
                    : 'hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <item.icon className="w-5 h-5" />
                {sidebarOpen && <span className="font-medium">{item.label}</span>}
              </button>
            ))}
          </nav>

          {/* User */}
          <div className="p-4 border-t border-gray-200 dark:border-gray-700">
            <div className="flex items-center space-x-3">
              <img src={user?.avatar} alt={user?.name} className="w-10 h-10 rounded-full" />
              {sidebarOpen && (
                <div className="flex-1">
                  <p className="font-semibold text-sm">{user?.name}</p>
                  <p className="text-xs text-gray-500">{user?.role}</p>
                </div>
              )}
            </div>
            {sidebarOpen && (
              <button
                onClick={handleLogout}
                className="w-full flex items-center space-x-2 mt-4 px-4 py-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
              >
                <LogOut className="w-4 h-4" />
                <span className="text-sm">Đăng xuất</span>
              </button>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <div className={`transition-all duration-300 ${sidebarOpen ? 'md:ml-64' : 'md:ml-20'}`}>
        {/* Header */}
        <header className="bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 sticky top-0 z-30">
          <div className="px-6 py-4 flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg"
              >
                <Menu className="w-6 h-6" />
              </button>
              <h1 className="text-2xl font-bold">
                {menuItems.find(item => item.id === activeMenu)?.label}
              </h1>
            </div>
            <div className="flex items-center space-x-4">
              <button className="relative p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Bell className="w-6 h-6" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
              </button>
              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg">
                <Settings className="w-6 h-6" />
              </button>
            </div>
          </div>
        </header>

        {/* Content */}
        <main className="p-6">
          {/* Overview */}
          {activeMenu === 'overview' && (
            <div className="space-y-6">
              {/* KPI Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <div className="card p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-gray-600 dark:text-gray-400 text-sm font-medium">Doanh thu</h3>
                    <TrendingUp className="w-5 h-5 text-green-500" />
                  </div>
                  <p className="text-3xl font-bold mb-1">{formatCurrency(statistics.revenue.total)}</p>
                  <p className="text-sm text-green-500">+{statistics.revenue.change}% so với tháng trước</p>
                </div>

                <div className="card p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-gray-600 dark:text-gray-400 text-sm font-medium">Đơn hàng</h3>
                    <ShoppingBag className="w-5 h-5 text-primary-500" />
                  </div>
                  <p className="text-3xl font-bold mb-1">{statistics.orders.total}</p>
                  <p className="text-sm text-green-500">+{statistics.orders.change}% so với tháng trước</p>
                </div>

                <div className="card p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-gray-600 dark:text-gray-400 text-sm font-medium">Khách hàng</h3>
                    <Users className="w-5 h-5 text-secondary-500" />
                  </div>
                  <p className="text-3xl font-bold mb-1">{statistics.customers.total}</p>
                  <p className="text-sm text-green-500">+{statistics.customers.change}% so với tháng trước</p>
                </div>

                <div className="card p-6">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-gray-600 dark:text-gray-400 text-sm font-medium">Khách hàng mới</h3>
                    <TrendingUp className="w-5 h-5 text-purple-500" />
                  </div>
                  <p className="text-3xl font-bold mb-1">{statistics.customers.new}</p>
                  <p className="text-sm text-gray-500">Tháng này</p>
                </div>
              </div>

              {/* Charts */}
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                {/* Revenue Chart */}
                <div className="card p-6">
                  <h3 className="text-lg font-bold mb-4">Doanh thu 10 ngày gần đây</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <LineChart data={statistics.revenue.data}>
                      <CartesianGrid strokeDasharray="3 3" />
                      <XAxis dataKey="date" tickFormatter={(val) => val.slice(8, 10)} />
                      <YAxis tickFormatter={(val) => `${(val / 1000000).toFixed(0)}M`} />
                      <Tooltip formatter={(val) => formatCurrency(val)} />
                      <Line type="monotone" dataKey="value" stroke="#3b82f6" strokeWidth={2} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Order Status Pie Chart */}
                <div className="card p-6">
                  <h3 className="text-lg font-bold mb-4">Trạng thái đơn hàng</h3>
                  <ResponsiveContainer width="100%" height={300}>
                    <PieChart>
                      <Pie
                        data={statistics.orders.breakdown}
                        dataKey="count"
                        nameKey="status"
                        cx="50%"
                        cy="50%"
                        outerRadius={100}
                        label={(entry) => `${entry.status}: ${entry.count}`}
                      >
                        {statistics.orders.breakdown.map((entry, index) => (
                          <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                      </Pie>
                      <Tooltip />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Top Products */}
              <div className="card p-6">
                <h3 className="text-lg font-bold mb-4">Sản phẩm bán chạy</h3>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-gray-700">
                        <th className="text-left py-3 px-4 font-semibold">Sản phẩm</th>
                        <th className="text-right py-3 px-4 font-semibold">Đã bán</th>
                        <th className="text-right py-3 px-4 font-semibold">Doanh thu</th>
                      </tr>
                    </thead>
                    <tbody>
                      {statistics.topProducts.map((product, index) => (
                        <tr key={index} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4">{product.name}</td>
                          <td className="py-3 px-4 text-right">{product.sales}</td>
                          <td className="py-3 px-4 text-right font-semibold text-secondary-500">
                            {formatCurrency(product.revenue)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Recent Orders */}
              <div className="card p-6">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold">Đơn hàng gần đây</h3>
                  <button onClick={() => setActiveMenu('orders')} className="text-primary-500 hover:text-primary-600 text-sm font-semibold">
                    Xem tất cả →
                  </button>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-gray-700">
                        <th className="text-left py-3 px-4 font-semibold">Mã đơn</th>
                        <th className="text-left py-3 px-4 font-semibold">Khách hàng</th>
                        <th className="text-left py-3 px-4 font-semibold">Ngày</th>
                        <th className="text-right py-3 px-4 font-semibold">Tổng tiền</th>
                        <th className="text-center py-3 px-4 font-semibold">Trạng thái</th>
                      </tr>
                    </thead>
                    <tbody>
                      {orders.slice(0, 5).map((order) => (
                        <tr key={order.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-medium">{order.id}</td>
                          <td className="py-3 px-4">{order.customerName}</td>
                          <td className="py-3 px-4 text-sm text-gray-500">{formatDate(order.createdAt)}</td>
                          <td className="py-3 px-4 text-right font-semibold">{formatCurrency(order.total)}</td>
                          <td className="py-3 px-4 text-center">
                            <span className={`badge badge-${orderStatuses[order.status].color}`}>
                              {orderStatuses[order.status].label}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Orders Management */}
          {activeMenu === 'orders' && (
            <div className="space-y-6">
              {/* Filters */}
              <div className="card p-6">
                <div className="flex flex-col md:flex-row gap-4">
                  <div className="flex-1">
                    <div className="relative">
                      <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                      <input
                        type="text"
                        placeholder="Tìm theo mã đơn, tên khách hàng..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                        className="input-field pl-10"
                      />
                    </div>
                  </div>
                  <select
                    value={statusFilter}
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="input-field md:w-48"
                  >
                    <option value="all">Tất cả trạng thái</option>
                    {Object.entries(orderStatuses).map(([key, value]) => (
                      <option key={key} value={key}>{value.label}</option>
                    ))}
                  </select>
                  <button className="btn-primary flex items-center space-x-2">
                    <Download className="w-5 h-5" />
                    <span>Xuất Excel</span>
                  </button>
                </div>
              </div>

              {/* Orders Table */}
              <div className="card p-6">
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b border-gray-200 dark:border-gray-700">
                        <th className="text-left py-3 px-4 font-semibold">Mã đơn</th>
                        <th className="text-left py-3 px-4 font-semibold">Khách hàng</th>
                        <th className="text-left py-3 px-4 font-semibold">Sản phẩm</th>
                        <th className="text-right py-3 px-4 font-semibold">Tổng tiền</th>
                        <th className="text-center py-3 px-4 font-semibold">Trạng thái</th>
                        <th className="text-center py-3 px-4 font-semibold">Hành động</th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredOrders.map((order) => (
                        <tr key={order.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800">
                          <td className="py-3 px-4 font-medium">{order.id}</td>
                          <td className="py-3 px-4">
                            <div>
                              <p className="font-semibold">{order.customerName}</p>
                              <p className="text-sm text-gray-500">{order.customerPhone}</p>
                            </div>
                          </td>
                          <td className="py-3 px-4">
                            <p className="text-sm">{order.products.length} sản phẩm</p>
                          </td>
                          <td className="py-3 px-4 text-right font-semibold text-secondary-500">
                            {formatCurrency(order.total)}
                          </td>
                          <td className="py-3 px-4 text-center">
                            <span className={`badge badge-${orderStatuses[order.status].color}`}>
                              {orderStatuses[order.status].label}
                            </span>
                          </td>
                          <td className="py-3 px-4">
                            <div className="flex items-center justify-center space-x-2">
                              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                                <Eye className="w-4 h-4" />
                              </button>
                              <button className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition-colors">
                                <Edit className="w-4 h-4" />
                              </button>
                              <button className="p-2 hover:bg-red-50 dark:hover:bg-red-900/20 text-red-500 rounded-lg transition-colors">
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* Products, Customers - Placeholders */}
          {(activeMenu === 'products' || activeMenu === 'customers') && (
            <div className="card p-12 text-center">
              <Package className="w-16 h-16 mx-auto mb-4 text-gray-400" />
              <h3 className="text-2xl font-bold mb-2">Tính năng đang phát triển</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Phần {menuItems.find(item => item.id === activeMenu)?.label} sẽ sớm được cập nhật
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminDashboard;
