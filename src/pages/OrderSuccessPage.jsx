import { Link, useParams } from 'react-router-dom';
import { CheckCircle, Package, Truck } from 'lucide-react';

const OrderSuccessPage = () => {
  const { orderId } = useParams();

  return (
    <div className="min-h-screen flex items-center justify-center py-12">
      <div className="max-w-2xl w-full text-center">
        <div className="card p-12">
          {/* Success Icon */}
          <div className="w-24 h-24 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-6 animate-scale-in">
            <CheckCircle className="w-16 h-16 text-green-500" />
          </div>

          <h1 className="text-4xl font-bold mb-4">Đặt hàng thành công!</h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 mb-8">
            Cảm ơn bạn đã mua sắm tại K-Shop
          </p>

          {/* Order Info */}
          <div className="bg-gray-50 dark:bg-gray-800 rounded-lg p-6 mb-8">
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-2">Mã đơn hàng</p>
            <p className="text-2xl font-bold text-primary-500 mb-4">{orderId}</p>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Chúng tôi đã gửi email xác nhận đến bạn
            </p>
          </div>

          {/* Timeline */}
          <div className="mb-8">
            <h3 className="font-bold text-lg mb-4">Dự kiến giao hàng</h3>
            <div className="flex items-center justify-center space-x-4">
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center text-white mb-2">
                  <Package className="w-6 h-6" />
                </div>
                <p className="text-sm font-semibold">Đã đặt</p>
                <p className="text-xs text-gray-500">Hôm nay</p>
              </div>
              <div className="w-16 h-1 bg-gray-300 dark:bg-gray-700"></div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-gray-300 dark:bg-gray-700 rounded-full flex items-center justify-center text-white mb-2">
                  <Truck className="w-6 h-6" />
                </div>
                <p className="text-sm font-semibold">Đang giao</p>
                <p className="text-xs text-gray-500">1-2 ngày</p>
              </div>
              <div className="w-16 h-1 bg-gray-300 dark:bg-gray-700"></div>
              <div className="flex flex-col items-center">
                <div className="w-12 h-12 bg-gray-300 dark:bg-gray-700 rounded-full flex items-center justify-center text-white mb-2">
                  <CheckCircle className="w-6 h-6" />
                </div>
                <p className="text-sm font-semibold">Hoàn thành</p>
                <p className="text-xs text-gray-500">2-3 ngày</p>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to={`/order/${orderId}`} className="btn-primary">
              Xem chi tiết đơn hàng
            </Link>
            <Link to="/" className="btn-outline">
              Tiếp tục mua sắm
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccessPage;
