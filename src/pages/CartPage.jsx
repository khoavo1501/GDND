import { Link } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowRight } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { formatCurrency } from '../utils/helpers';

const CartPage = () => {
  const { cartItems, removeFromCart, updateQuantity, getCartTotal, getCartCount, clearCart } = useCart();

  if (cartItems.length === 0) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <ShoppingBag className="w-24 h-24 mx-auto mb-4 text-gray-400" />
          <h2 className="text-3xl font-bold mb-2">Giỏ hàng trống</h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Hãy thêm sản phẩm vào giỏ hàng để tiếp tục mua sắm
          </p>
          <Link to="/" className="btn-primary">
            Tiếp tục mua sắm
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold mb-8">
          Giỏ hàng của bạn ({getCartCount()} sản phẩm)
        </h1>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            {cartItems.map((item) => (
              <div key={item.cartItemId} className="card p-6">
                <div className="flex gap-6">
                  {/* Image */}
                  <Link to={`/product/${item.slug}`} className="flex-shrink-0">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="w-32 h-32 object-cover rounded-lg"
                    />
                  </Link>

                  {/* Info */}
                  <div className="flex-1">
                    <Link
                      to={`/product/${item.slug}`}
                      className="font-semibold text-lg hover:text-primary-500 transition-colors mb-2 block"
                    >
                      {item.name}
                    </Link>
                    <p className="text-sm text-gray-500 mb-2">{item.brand}</p>
                    
                    {/* Options */}
                    <div className="flex gap-4 text-sm mb-3">
                      {item.selectedColor && (
                        <span className="text-gray-600 dark:text-gray-400">
                          Màu: <span className="font-medium">{item.selectedColor}</span>
                        </span>
                      )}
                      {item.selectedStorage && (
                        <span className="text-gray-600 dark:text-gray-400">
                          Dung lượng: <span className="font-medium">{item.selectedStorage}</span>
                        </span>
                      )}
                    </div>

                    <div className="flex items-center justify-between">
                      {/* Quantity */}
                      <div className="flex items-center border-2 border-gray-300 dark:border-gray-700 rounded-lg">
                        <button
                          onClick={() => updateQuantity(item.cartItemId, item.quantity - 1)}
                          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-4 font-semibold">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.cartItemId, item.quantity + 1)}
                          className="p-2 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>

                      {/* Price */}
                      <div className="text-right">
                        <p className="text-2xl font-bold text-secondary-500">
                          {formatCurrency(item.price * item.quantity)}
                        </p>
                        {item.originalPrice > item.price && (
                          <p className="text-sm text-gray-400 line-through">
                            {formatCurrency(item.originalPrice * item.quantity)}
                          </p>
                        )}
                      </div>

                      {/* Remove */}
                      <button
                        onClick={() => removeFromCart(item.cartItemId)}
                        className="p-2 text-red-500 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                      >
                        <Trash2 className="w-5 h-5" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ))}

            <button
              onClick={clearCart}
              className="text-red-500 hover:text-red-600 font-semibold flex items-center space-x-2"
            >
              <Trash2 className="w-4 h-4" />
              <span>Xóa tất cả</span>
            </button>
          </div>

          {/* Summary */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-36">
              <h2 className="text-xl font-bold mb-6">Tổng đơn hàng</h2>

              <div className="space-y-4 mb-6">
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Tạm tính</span>
                  <span className="font-semibold">{formatCurrency(getCartTotal())}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600 dark:text-gray-400">Phí vận chuyển</span>
                  <span className="font-semibold text-green-500">Miễn phí</span>
                </div>
                <div className="pt-4 border-t border-gray-200 dark:border-gray-700">
                  <div className="flex justify-between text-lg">
                    <span className="font-semibold">Tổng cộng</span>
                    <span className="font-bold text-secondary-500 text-2xl">
                      {formatCurrency(getCartTotal())}
                    </span>
                  </div>
                </div>
              </div>

              {/* Coupon */}
              <div className="mb-6">
                <label className="block text-sm font-semibold mb-2">Mã giảm giá</label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Nhập mã..."
                    className="input-field flex-1"
                  />
                  <button className="btn-outline">Áp dụng</button>
                </div>
              </div>

              <Link to="/checkout" className="w-full btn-secondary flex items-center justify-center space-x-2 mb-4">
                <span>Thanh toán</span>
                <ArrowRight className="w-5 h-5" />
              </Link>

              <Link to="/" className="w-full btn-outline flex items-center justify-center">
                Tiếp tục mua sắm
              </Link>

              {/* Trust Badges */}
              <div className="mt-6 pt-6 border-t border-gray-200 dark:border-gray-700 space-y-3 text-sm">
                <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                  <span>✓</span>
                  <span>Thanh toán an toàn & bảo mật</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                  <span>✓</span>
                  <span>Miễn phí đổi trả trong 7 ngày</span>
                </div>
                <div className="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
                  <span>✓</span>
                  <span>Giao hàng nhanh toàn quốc</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
