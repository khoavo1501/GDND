import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Check, ChevronRight, CreditCard, Truck, Package } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { useAuth } from '../contexts/AuthContext';
import { formatCurrency } from '../utils/helpers';

const CheckoutPage = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState({
    fullName: '',
    phone: '',
    email: '',
    address: '',
    district: '',
    city: '',
    deliveryMethod: 'home',
    saveInfo: false,
    paymentMethod: 'cod',
    cardNumber: '',
    cardName: '',
    cardExpiry: '',
    cardCVV: '',
    agreeTerms: false,
  });
  const [loading, setLoading] = useState(false);

  const { cartItems, getCartTotal, clearCart } = useCart();
  const { user } = useAuth();
  const navigate = useNavigate();

  const steps = [
    { id: 1, title: 'Thông tin', icon: Package },
    { id: 2, title: 'Thanh toán', icon: CreditCard },
    { id: 3, title: 'Xác nhận', icon: Check },
  ];

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData({
      ...formData,
      [name]: type === 'checkbox' ? checked : value,
    });
  };

  const handleNextStep = () => {
    // Validation for each step
    if (currentStep === 1) {
      if (!formData.fullName || !formData.phone || !formData.address) {
        alert('Vui lòng điền đầy đủ thông tin giao hàng');
        return;
      }
    }
    if (currentStep === 2) {
      if (!formData.paymentMethod) {
        alert('Vui lòng chọn phương thức thanh toán');
        return;
      }
      if (formData.paymentMethod === 'credit_card') {
        if (!formData.cardNumber || !formData.cardName || !formData.cardExpiry || !formData.cardCVV) {
          alert('Vui lòng điền đầy đủ thông tin thẻ');
          return;
        }
      }
    }
    setCurrentStep(currentStep + 1);
  };

  const handleSubmit = async () => {
    if (!formData.agreeTerms) {
      alert('Vui lòng đồng ý với điều khoản');
      return;
    }

    setLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const orderId = 'ORD' + Math.random().toString(36).substr(2, 9).toUpperCase();
    clearCart();
    navigate(`/order-success/${orderId}`);
  };

  if (cartItems.length === 0) {
    navigate('/cart');
    return null;
  }

  const subtotal = getCartTotal();
  const shippingFee = subtotal >= 500000 ? 0 : 50000;
  const total = subtotal + shippingFee;

  return (
    <div className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <h1 className="text-3xl font-bold mb-8">Thanh toán</h1>

        {/* Progress Steps */}
        <div className="mb-12">
          <div className="flex items-center justify-center">
            {steps.map((step, index) => (
              <div key={step.id} className="flex items-center">
                <div className="flex flex-col items-center">
                  <div
                    className={`w-16 h-16 rounded-full flex items-center justify-center transition-all ${
                      currentStep >= step.id
                        ? 'bg-primary-500 text-white'
                        : 'bg-gray-200 dark:bg-gray-700 text-gray-500'
                    }`}
                  >
                    <step.icon className="w-8 h-8" />
                  </div>
                  <span className="mt-2 text-sm font-semibold">{step.title}</span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-24 h-1 mx-4 ${currentStep > step.id ? 'bg-primary-500' : 'bg-gray-200 dark:bg-gray-700'}`} />
                )}
              </div>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Form */}
          <div className="lg:col-span-2">
            <div className="card p-8">
              {/* Step 1: Shipping Info */}
              {currentStep === 1 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold mb-6">Thông tin giao hàng</h2>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Họ và tên *</label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="Nguyễn Văn A"
                        required
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Số điện thoại *</label>
                      <input
                        type="tel"
                        name="phone"
                        value={formData.phone}
                        onChange={handleChange}
                        className="input-field"
                        placeholder="0901234567"
                        required
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={formData.email}
                      onChange={handleChange}
                      className="input-field"
                      placeholder="email@example.com"
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-sm font-semibold mb-2">Tỉnh/Thành phố *</label>
                      <select name="city" value={formData.city} onChange={handleChange} className="input-field" required>
                        <option value="">Chọn tỉnh/thành</option>
                        <option value="HCM">TP. Hồ Chí Minh</option>
                        <option value="HN">Hà Nội</option>
                        <option value="DN">Đà Nẵng</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-semibold mb-2">Quận/Huyện *</label>
                      <select name="district" value={formData.district} onChange={handleChange} className="input-field" required>
                        <option value="">Chọn quận/huyện</option>
                        <option value="Q1">Quận 1</option>
                        <option value="Q2">Quận 2</option>
                        <option value="Q3">Quận 3</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-2">Địa chỉ cụ thể *</label>
                    <textarea
                      name="address"
                      value={formData.address}
                      onChange={handleChange}
                      className="input-field"
                      rows="3"
                      placeholder="Số nhà, tên đường..."
                      required
                    ></textarea>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold mb-4">Phương thức giao hàng</label>
                    <div className="space-y-3">
                      <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:border-primary-500 transition-colors">
                        <input
                          type="radio"
                          name="deliveryMethod"
                          value="home"
                          checked={formData.deliveryMethod === 'home'}
                          onChange={handleChange}
                          className="mr-3"
                        />
                        <Truck className="w-5 h-5 mr-3 text-primary-500" />
                        <div>
                          <p className="font-semibold">Giao hàng tại nhà</p>
                          <p className="text-sm text-gray-500">Giao trong 2-3 ngày</p>
                        </div>
                      </label>
                      <label className="flex items-center p-4 border-2 rounded-lg cursor-pointer hover:border-primary-500 transition-colors">
                        <input
                          type="radio"
                          name="deliveryMethod"
                          value="store"
                          checked={formData.deliveryMethod === 'store'}
                          onChange={handleChange}
                          className="mr-3"
                        />
                        <Package className="w-5 h-5 mr-3 text-primary-500" />
                        <div>
                          <p className="font-semibold">Nhận tại cửa hàng</p>
                          <p className="text-sm text-gray-500">Sẵn sàng trong 2 giờ</p>
                        </div>
                      </label>
                    </div>
                  </div>

                  <label className="flex items-center space-x-2 cursor-pointer">
                    <input
                      type="checkbox"
                      name="saveInfo"
                      checked={formData.saveInfo}
                      onChange={handleChange}
                      className="rounded border-gray-300 text-primary-500 focus:ring-primary-500"
                    />
                    <span className="text-sm">Lưu thông tin cho lần mua sau</span>
                  </label>
                </div>
              )}

              {/* Step 2: Payment */}
              {currentStep === 2 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold mb-6">Phương thức thanh toán</h2>
                  
                  <div className="space-y-3">
                    <label className="flex items-start p-4 border-2 rounded-lg cursor-pointer hover:border-primary-500 transition-colors">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="cod"
                        checked={formData.paymentMethod === 'cod'}
                        onChange={handleChange}
                        className="mr-3 mt-1"
                      />
                      <div className="flex-1">
                        <div className="flex items-center mb-1">
                          <span className="text-2xl mr-2">💵</span>
                          <p className="font-semibold">Thanh toán khi nhận hàng (COD)</p>
                        </div>
                        <p className="text-sm text-gray-500">Thanh toán bằng tiền mặt khi nhận hàng</p>
                      </div>
                    </label>

                    <label className="flex items-start p-4 border-2 rounded-lg cursor-pointer hover:border-primary-500 transition-colors">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="bank_transfer"
                        checked={formData.paymentMethod === 'bank_transfer'}
                        onChange={handleChange}
                        className="mr-3 mt-1"
                      />
                      <div className="flex-1">
                        <div className="flex items-center mb-1">
                          <span className="text-2xl mr-2">🏦</span>
                          <p className="font-semibold">Chuyển khoản ngân hàng</p>
                        </div>
                        <p className="text-sm text-gray-500">Chuyển khoản qua ngân hàng</p>
                      </div>
                    </label>

                    <label className="flex items-start p-4 border-2 rounded-lg cursor-pointer hover:border-primary-500 transition-colors">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="e_wallet"
                        checked={formData.paymentMethod === 'e_wallet'}
                        onChange={handleChange}
                        className="mr-3 mt-1"
                      />
                      <div className="flex-1">
                        <div className="flex items-center mb-1">
                          <span className="text-2xl mr-2">📱</span>
                          <p className="font-semibold">Ví điện tử</p>
                        </div>
                        <p className="text-sm text-gray-500">MoMo, ZaloPay, VNPay</p>
                      </div>
                    </label>

                    <label className="flex items-start p-4 border-2 rounded-lg cursor-pointer hover:border-primary-500 transition-colors">
                      <input
                        type="radio"
                        name="paymentMethod"
                        value="credit_card"
                        checked={formData.paymentMethod === 'credit_card'}
                        onChange={handleChange}
                        className="mr-3 mt-1"
                      />
                      <div className="flex-1">
                        <div className="flex items-center mb-1">
                          <span className="text-2xl mr-2">💳</span>
                          <p className="font-semibold">Thẻ tín dụng/Ghi nợ</p>
                        </div>
                        <p className="text-sm text-gray-500">Visa, Mastercard, JCB</p>
                      </div>
                    </label>
                  </div>

                  {formData.paymentMethod === 'credit_card' && (
                    <div className="space-y-4 mt-6 p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
                      <div>
                        <label className="block text-sm font-semibold mb-2">Số thẻ</label>
                        <input
                          type="text"
                          name="cardNumber"
                          value={formData.cardNumber}
                          onChange={handleChange}
                          className="input-field"
                          placeholder="1234 5678 9012 3456"
                          maxLength="19"
                        />
                      </div>
                      <div>
                        <label className="block text-sm font-semibold mb-2">Tên chủ thẻ</label>
                        <input
                          type="text"
                          name="cardName"
                          value={formData.cardName}
                          onChange={handleChange}
                          className="input-field"
                          placeholder="NGUYEN VAN A"
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-4">
                        <div>
                          <label className="block text-sm font-semibold mb-2">Ngày hết hạn</label>
                          <input
                            type="text"
                            name="cardExpiry"
                            value={formData.cardExpiry}
                            onChange={handleChange}
                            className="input-field"
                            placeholder="MM/YY"
                            maxLength="5"
                          />
                        </div>
                        <div>
                          <label className="block text-sm font-semibold mb-2">CVV</label>
                          <input
                            type="text"
                            name="cardCVV"
                            value={formData.cardCVV}
                            onChange={handleChange}
                            className="input-field"
                            placeholder="123"
                            maxLength="3"
                          />
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Step 3: Confirm */}
              {currentStep === 3 && (
                <div className="space-y-6">
                  <h2 className="text-2xl font-bold mb-6">Xác nhận đơn hàng</h2>
                  
                  {/* Shipping Info */}
                  <div className="p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <h3 className="font-bold mb-3">Thông tin giao hàng</h3>
                    <p><strong>Họ tên:</strong> {formData.fullName}</p>
                    <p><strong>Điện thoại:</strong> {formData.phone}</p>
                    <p><strong>Địa chỉ:</strong> {formData.address}, {formData.district}, {formData.city}</p>
                    <p><strong>Phương thức:</strong> {formData.deliveryMethod === 'home' ? 'Giao hàng tại nhà' : 'Nhận tại cửa hàng'}</p>
                  </div>

                  {/* Payment Info */}
                  <div className="p-6 bg-gray-50 dark:bg-gray-800 rounded-lg">
                    <h3 className="font-bold mb-3">Phương thức thanh toán</h3>
                    <p>
                      {formData.paymentMethod === 'cod' && '💵 Thanh toán khi nhận hàng'}
                      {formData.paymentMethod === 'bank_transfer' && '🏦 Chuyển khoản ngân hàng'}
                      {formData.paymentMethod === 'e_wallet' && '📱 Ví điện tử'}
                      {formData.paymentMethod === 'credit_card' && '💳 Thẻ tín dụng/Ghi nợ'}
                    </p>
                  </div>

                  {/* Products */}
                  <div>
                    <h3 className="font-bold mb-3">Sản phẩm ({cartItems.length})</h3>
                    <div className="space-y-3">
                      {cartItems.map((item) => (
                        <div key={item.cartItemId} className="flex items-center gap-4 p-3 bg-gray-50 dark:bg-gray-800 rounded-lg">
                          <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                          <div className="flex-1">
                            <p className="font-semibold text-sm">{item.name}</p>
                            <p className="text-xs text-gray-500">SL: {item.quantity}</p>
                          </div>
                          <p className="font-bold">{formatCurrency(item.price * item.quantity)}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Terms */}
                  <label className="flex items-start space-x-2 cursor-pointer p-4 border-2 rounded-lg">
                    <input
                      type="checkbox"
                      name="agreeTerms"
                      checked={formData.agreeTerms}
                      onChange={handleChange}
                      className="rounded border-gray-300 text-primary-500 focus:ring-primary-500 mt-1"
                    />
                    <span className="text-sm">
                      Tôi đồng ý với điều khoản và điều kiện của K-Shop, và xác nhận tất cả thông tin trên là chính xác.
                    </span>
                  </label>
                </div>
              )}

              {/* Navigation Buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
                {currentStep > 1 && (
                  <button
                    onClick={() => setCurrentStep(currentStep - 1)}
                    className="btn-outline"
                  >
                    Quay lại
                  </button>
                )}
                {currentStep < 3 ? (
                  <button
                    onClick={handleNextStep}
                    className="btn-primary ml-auto flex items-center space-x-2"
                  >
                    <span>Tiếp tục</span>
                    <ChevronRight className="w-5 h-5" />
                  </button>
                ) : (
                  <button
                    onClick={handleSubmit}
                    disabled={loading}
                    className="btn-secondary ml-auto"
                  >
                    {loading ? 'Đang xử lý...' : 'Đặt hàng'}
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Order Summary */}
          <div className="lg:col-span-1">
            <div className="card p-6 sticky top-36">
              <h2 className="text-xl font-bold mb-4">Đơn hàng</h2>
              <div className="space-y-3 mb-4">
                {cartItems.map((item) => (
                  <div key={item.cartItemId} className="flex gap-3">
                    <img src={item.image} alt={item.name} className="w-16 h-16 object-cover rounded" />
                    <div className="flex-1">
                      <p className="text-sm font-semibold line-clamp-2">{item.name}</p>
                      <p className="text-xs text-gray-500">SL: {item.quantity}</p>
                    </div>
                    <p className="text-sm font-bold">{formatCurrency(item.price * item.quantity)}</p>
                  </div>
                ))}
              </div>

              <div className="space-y-3 pt-4 border-t border-gray-200 dark:border-gray-700">
                <div className="flex justify-between">
                  <span>Tạm tính</span>
                  <span className="font-semibold">{formatCurrency(subtotal)}</span>
                </div>
                <div className="flex justify-between">
                  <span>Phí vận chuyển</span>
                  <span className="font-semibold">{shippingFee === 0 ? 'Miễn phí' : formatCurrency(shippingFee)}</span>
                </div>
                <div className="flex justify-between text-lg pt-3 border-t border-gray-200 dark:border-gray-700">
                  <span className="font-bold">Tổng cộng</span>
                  <span className="font-bold text-secondary-500 text-2xl">{formatCurrency(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
