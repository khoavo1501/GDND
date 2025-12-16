import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import {
  ShoppingBag, Package, TrendingUp, Heart, Calendar, CreditCard,
  ChevronRight, Download, FileText, Eye, Star
} from 'lucide-react';
import { LineChart, Line, BarChart, Bar, PieChart, Pie, Cell, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { orders, orderStatuses } from '../data/orders';
import { formatCurrency, formatDate } from '../utils/helpers';
import { useAuth } from '../contexts/AuthContext';

const UserStatisticsPage = () => {
  const { user } = useAuth();
  const [timeRange, setTimeRange] = useState('all'); // all, month, year
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());

  // Lọc đơn hàng của user hiện tại
  const userOrders = useMemo(() => {
    return orders.filter(order => order.customerEmail === user?.email);
  }, [user]);

  // Tính toán thống kê
  const statistics = useMemo(() => {
    const now = new Date();
    const currentMonth = now.getMonth();
    const currentYear = now.getFullYear();

    // Filter by time range
    let filteredOrders = userOrders;
    if (timeRange === 'month') {
      filteredOrders = userOrders.filter(order => {
        const orderDate = new Date(order.createdAt);
        return orderDate.getMonth() === currentMonth && orderDate.getFullYear() === currentYear;
      });
    } else if (timeRange === 'year') {
      filteredOrders = userOrders.filter(order => {
        const orderDate = new Date(order.createdAt);
        return orderDate.getFullYear() === selectedYear;
      });
    }

    // Tổng số đơn hàng
    const totalOrders = filteredOrders.length;

    // Tổng chi tiêu
    const totalSpent = filteredOrders.reduce((sum, order) => sum + order.total, 0);

    // Số sản phẩm đã mua
    const totalProducts = filteredOrders.reduce((sum, order) => {
      return sum + order.products.reduce((pSum, p) => pSum + p.quantity, 0);
    }, 0);

    // Đơn hàng theo trạng thái
    const ordersByStatus = Object.keys(orderStatuses).map(status => ({
      status: orderStatuses[status].label,
      count: filteredOrders.filter(order => order.status === status).length,
      color: orderStatuses[status].color
    }));

    // Chi tiêu theo tháng (12 tháng gần nhất)
    const spendingByMonth = [];
    for (let i = 11; i >= 0; i--) {
      const date = new Date();
      date.setMonth(date.getMonth() - i);
      const month = date.getMonth();
      const year = date.getFullYear();
      const monthOrders = userOrders.filter(order => {
        const orderDate = new Date(order.createdAt);
        return orderDate.getMonth() === month && orderDate.getFullYear() === year;
      });
      const total = monthOrders.reduce((sum, order) => sum + order.total, 0);
      spendingByMonth.push({
        month: `${date.getMonth() + 1}/${date.getFullYear()}`,
        value: total,
        orders: monthOrders.length
      });
    }

    // Danh mục sản phẩm đã mua
    const categorySpending = {};
    filteredOrders.forEach(order => {
      order.products.forEach(product => {
        const category = product.category || 'Khác';
        if (!categorySpending[category]) {
          categorySpending[category] = { category, total: 0, quantity: 0 };
        }
        categorySpending[category].total += product.price * product.quantity;
        categorySpending[category].quantity += product.quantity;
      });
    });

    // Trung bình đơn hàng
    const averageOrder = totalOrders > 0 ? totalSpent / totalOrders : 0;

    // Sản phẩm mua nhiều nhất
    const productCount = {};
    filteredOrders.forEach(order => {
      order.products.forEach(product => {
        if (!productCount[product.name]) {
          productCount[product.name] = {
            name: product.name,
            quantity: 0,
            total: 0,
            image: product.image
          };
        }
        productCount[product.name].quantity += product.quantity;
        productCount[product.name].total += product.price * product.quantity;
      });
    });
    const topProducts = Object.values(productCount)
      .sort((a, b) => b.quantity - a.quantity)
      .slice(0, 5);

    return {
      totalOrders,
      totalSpent,
      totalProducts,
      averageOrder,
      ordersByStatus,
      spendingByMonth,
      categorySpending: Object.values(categorySpending),
      topProducts
    };
  }, [userOrders, timeRange, selectedYear]);

  const COLORS = ['#3b82f6', '#f97316', '#10b981', '#ef4444', '#8b5cf6', '#f59e0b'];

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900 py-8">
      <div className="container mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <nav className="flex items-center space-x-2 text-sm text-gray-600 dark:text-gray-400 mb-4">
            <Link to="/" className="hover:text-primary-500">Trang chủ</Link>
            <ChevronRight className="w-4 h-4" />
            <Link to="/account" className="hover:text-primary-500">Tài khoản</Link>
            <ChevronRight className="w-4 h-4" />
            <span className="text-gray-900 dark:text-white font-medium">Thống kê mua hàng</span>
          </nav>
          
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
            <div>
              <h1 className="text-3xl font-bold mb-2">📊 Thống Kê Mua Hàng</h1>
              <p className="text-gray-600 dark:text-gray-400">
                Tổng quan chi tiêu và lịch sử mua hàng của bạn
              </p>
            </div>
            
            <div className="flex items-center space-x-3">
              <select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                className="input-field"
              >
                <option value="all">Tất cả thời gian</option>
                <option value="month">Tháng này</option>
                <option value="year">Năm {selectedYear}</option>
              </select>
              
              {timeRange === 'year' && (
                <select
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(Number(e.target.value))}
                  className="input-field"
                >
                  {[2025, 2024, 2023, 2022].map(year => (
                    <option key={year} value={year}>{year}</option>
                  ))}
                </select>
              )}
              
              <button className="btn-outline flex items-center space-x-2">
                <Download className="w-5 h-5" />
                <span>Xuất báo cáo</span>
              </button>
            </div>
          </div>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="card p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center">
                <ShoppingBag className="w-6 h-6 text-primary-500" />
              </div>
              <span className="text-xs text-gray-500 bg-gray-100 dark:bg-gray-800 px-2 py-1 rounded-full">
                {timeRange === 'all' ? 'Tổng' : timeRange === 'month' ? 'Tháng này' : `Năm ${selectedYear}`}
              </span>
            </div>
            <p className="text-2xl font-bold mb-1">{statistics.totalOrders}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Đơn hàng</p>
          </div>

          <div className="card p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-secondary-100 dark:bg-secondary-900/30 rounded-full flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-secondary-500" />
              </div>
              <TrendingUp className="w-5 h-5 text-green-500" />
            </div>
            <p className="text-2xl font-bold mb-1">{formatCurrency(statistics.totalSpent)}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Tổng chi tiêu</p>
          </div>

          <div className="card p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center">
                <Package className="w-6 h-6 text-green-500" />
              </div>
            </div>
            <p className="text-2xl font-bold mb-1">{statistics.totalProducts}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Sản phẩm đã mua</p>
          </div>

          <div className="card p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-center justify-between mb-3">
              <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/30 rounded-full flex items-center justify-center">
                <FileText className="w-6 h-6 text-purple-500" />
              </div>
            </div>
            <p className="text-2xl font-bold mb-1">{formatCurrency(statistics.averageOrder)}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">Trung bình/đơn</p>
          </div>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
          {/* Spending Trend */}
          <div className="lg:col-span-2 card p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-xl font-bold">📈 Chi Tiêu Theo Tháng</h2>
              <div className="flex items-center space-x-2 text-sm">
                <Calendar className="w-4 h-4 text-gray-400" />
                <span className="text-gray-600 dark:text-gray-400">12 tháng gần nhất</span>
              </div>
            </div>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={statistics.spendingByMonth}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis 
                  dataKey="month" 
                  tick={{ fontSize: 12 }}
                  stroke="#9ca3af"
                />
                <YAxis 
                  tickFormatter={(val) => `${(val / 1000000).toFixed(0)}M`}
                  tick={{ fontSize: 12 }}
                  stroke="#9ca3af"
                />
                <Tooltip 
                  formatter={(val) => formatCurrency(val)}
                  contentStyle={{ 
                    backgroundColor: 'white',
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="value" 
                  stroke="#3b82f6" 
                  strokeWidth={3}
                  dot={{ fill: '#3b82f6', r: 4 }}
                  activeDot={{ r: 6 }}
                />
              </LineChart>
            </ResponsiveContainer>
          </div>

          {/* Order Status */}
          <div className="card p-6">
            <h2 className="text-xl font-bold mb-6">📦 Trạng Thái Đơn Hàng</h2>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statistics.ordersByStatus.filter(item => item.count > 0)}
                  dataKey="count"
                  nameKey="status"
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  label={(entry) => `${entry.count}`}
                  labelLine={false}
                >
                  {statistics.ordersByStatus.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
            <div className="mt-4 space-y-2">
              {statistics.ordersByStatus.filter(item => item.count > 0).map((item, index) => (
                <div key={index} className="flex items-center justify-between text-sm">
                  <div className="flex items-center space-x-2">
                    <div 
                      className="w-3 h-3 rounded-full" 
                      style={{ backgroundColor: COLORS[index % COLORS.length] }}
                    ></div>
                    <span>{item.status}</span>
                  </div>
                  <span className="font-semibold">{item.count}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Top Products & Category Spending */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Top Products */}
          <div className="card p-6">
            <h2 className="text-xl font-bold mb-6">🏆 Sản Phẩm Mua Nhiều Nhất</h2>
            <div className="space-y-4">
              {statistics.topProducts.length > 0 ? (
                statistics.topProducts.map((product, index) => (
                  <div key={index} className="flex items-center space-x-4 p-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
                    <div className="flex-shrink-0">
                      <img 
                        src={product.image} 
                        alt={product.name}
                        className="w-16 h-16 object-cover rounded-lg"
                      />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-semibold text-sm truncate mb-1">{product.name}</p>
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-gray-600 dark:text-gray-400">
                          Số lượng: {product.quantity}
                        </span>
                        <span className="font-bold text-secondary-500">
                          {formatCurrency(product.total)}
                        </span>
                      </div>
                    </div>
                    <div className="flex-shrink-0">
                      <div className="w-8 h-8 bg-primary-100 dark:bg-primary-900/30 rounded-full flex items-center justify-center">
                        <span className="text-xs font-bold text-primary-500">#{index + 1}</span>
                      </div>
                    </div>
                  </div>
                ))
              ) : (
                <div className="text-center py-8 text-gray-500">
                  <Package className="w-12 h-12 mx-auto mb-3 opacity-50" />
                  <p>Chưa có dữ liệu</p>
                </div>
              )}
            </div>
          </div>

          {/* Category Spending */}
          <div className="card p-6">
            <h2 className="text-xl font-bold mb-6">📊 Chi Tiêu Theo Danh Mục</h2>
            {statistics.categorySpending.length > 0 ? (
              <>
                <ResponsiveContainer width="100%" height={200}>
                  <BarChart data={statistics.categorySpending}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                    <XAxis dataKey="category" tick={{ fontSize: 11 }} stroke="#9ca3af" />
                    <YAxis tickFormatter={(val) => `${(val / 1000000).toFixed(0)}M`} tick={{ fontSize: 11 }} stroke="#9ca3af" />
                    <Tooltip formatter={(val) => formatCurrency(val)} />
                    <Bar dataKey="total" fill="#3b82f6" radius={[8, 8, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
                <div className="mt-6 space-y-3">
                  {statistics.categorySpending.map((cat, index) => (
                    <div key={index} className="flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <div 
                          className="w-3 h-3 rounded-full" 
                          style={{ backgroundColor: COLORS[index % COLORS.length] }}
                        ></div>
                        <span className="text-sm">{cat.category}</span>
                      </div>
                      <div className="text-right">
                        <p className="font-semibold text-sm">{formatCurrency(cat.total)}</p>
                        <p className="text-xs text-gray-500">{cat.quantity} sản phẩm</p>
                      </div>
                    </div>
                  ))}
                </div>
              </>
            ) : (
              <div className="text-center py-8 text-gray-500">
                <FileText className="w-12 h-12 mx-auto mb-3 opacity-50" />
                <p>Chưa có dữ liệu</p>
              </div>
            )}
          </div>
        </div>

        {/* Recent Orders */}
        <div className="card p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold">🛍️ Đơn Hàng Gần Đây</h2>
            <Link 
              to="/account/orders" 
              className="text-primary-500 hover:text-primary-600 text-sm font-semibold flex items-center space-x-1"
            >
              <span>Xem tất cả</span>
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
          
          {userOrders.length > 0 ? (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200 dark:border-gray-700">
                    <th className="text-left py-3 px-4 font-semibold text-sm">Mã đơn</th>
                    <th className="text-left py-3 px-4 font-semibold text-sm">Ngày đặt</th>
                    <th className="text-left py-3 px-4 font-semibold text-sm">Sản phẩm</th>
                    <th className="text-right py-3 px-4 font-semibold text-sm">Tổng tiền</th>
                    <th className="text-center py-3 px-4 font-semibold text-sm">Trạng thái</th>
                    <th className="text-center py-3 px-4 font-semibold text-sm">Hành động</th>
                  </tr>
                </thead>
                <tbody>
                  {userOrders.slice(0, 10).map((order) => (
                    <tr key={order.id} className="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors">
                      <td className="py-4 px-4">
                        <span className="font-mono text-sm font-semibold">{order.id}</span>
                      </td>
                      <td className="py-4 px-4 text-sm text-gray-600 dark:text-gray-400">
                        {formatDate(order.createdAt)}
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center space-x-2">
                          <img 
                            src={order.products[0].image} 
                            alt={order.products[0].name}
                            className="w-10 h-10 object-cover rounded"
                          />
                          <div>
                            <p className="text-sm font-medium truncate max-w-[200px]">
                              {order.products[0].name}
                            </p>
                            {order.products.length > 1 && (
                              <p className="text-xs text-gray-500">
                                +{order.products.length - 1} sản phẩm khác
                              </p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="py-4 px-4 text-right">
                        <span className="font-bold text-secondary-500">
                          {formatCurrency(order.total)}
                        </span>
                      </td>
                      <td className="py-4 px-4 text-center">
                        <span className={`badge badge-${orderStatuses[order.status].color}`}>
                          {orderStatuses[order.status].label}
                        </span>
                      </td>
                      <td className="py-4 px-4">
                        <div className="flex items-center justify-center space-x-2">
                          <Link 
                            to={`/account/orders/${order.id}`}
                            className="p-2 hover:bg-primary-50 dark:hover:bg-primary-900/20 text-primary-500 rounded-lg transition-colors"
                            title="Xem chi tiết"
                          >
                            <Eye className="w-4 h-4" />
                          </Link>
                          {order.status === 'delivered' && (
                            <button 
                              className="p-2 hover:bg-yellow-50 dark:hover:bg-yellow-900/20 text-yellow-500 rounded-lg transition-colors"
                              title="Đánh giá"
                            >
                              <Star className="w-4 h-4" />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-12">
              <ShoppingBag className="w-16 h-16 mx-auto mb-4 text-gray-300 dark:text-gray-700" />
              <h3 className="text-xl font-bold mb-2">Chưa có đơn hàng nào</h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                Bắt đầu mua sắm để xem thống kê chi tiêu của bạn
              </p>
              <Link to="/" className="btn-primary">
                Khám phá sản phẩm
              </Link>
            </div>
          )}
        </div>

        {/* Insights */}
        {userOrders.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card p-6 bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20 border-blue-200 dark:border-blue-800">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                  <TrendingUp className="w-5 h-5 text-white" />
                </div>
              </div>
              <h3 className="font-bold mb-2">Khuyến nghị</h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                Bạn đã tiết kiệm được <strong>{formatCurrency(userOrders.reduce((sum, o) => sum + (o.discount || 0), 0))}</strong> từ các chương trình khuyến mãi!
              </p>
            </div>

            <div className="card p-6 bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900/20 dark:to-green-800/20 border-green-200 dark:border-green-800">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                  <Heart className="w-5 h-5 text-white" />
                </div>
              </div>
              <h3 className="font-bold mb-2">Thành viên thân thiết</h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                Bạn đã mua <strong>{statistics.totalOrders} đơn hàng</strong>. Cảm ơn bạn đã tin tưởng K-Shop!
              </p>
            </div>

            <div className="card p-6 bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900/20 dark:to-purple-800/20 border-purple-200 dark:border-purple-800">
              <div className="flex items-start justify-between mb-3">
                <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                  <Star className="w-5 h-5 text-white" />
                </div>
              </div>
              <h3 className="font-bold mb-2">Điểm thưởng</h3>
              <p className="text-sm text-gray-700 dark:text-gray-300">
                Bạn có <strong>{Math.floor(statistics.totalSpent / 1000)}</strong> điểm. Đổi ngay để nhận ưu đãi!
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default UserStatisticsPage;
