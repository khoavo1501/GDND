import { Link } from 'react-router-dom';
import { 
  Facebook, Instagram, Twitter, Youtube, Mail, Phone, MapPin,
  CreditCard, Shield, Truck, HeadphonesIcon
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-gray-900 text-gray-300">
      {/* Features */}
      <div className="border-b border-gray-800">
        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-primary-500/10 rounded-lg flex items-center justify-center">
                <Truck className="w-6 h-6 text-primary-500" />
              </div>
              <div>
                <h4 className="font-semibold text-white">Miễn phí vận chuyển</h4>
                <p className="text-sm">Đơn hàng từ 500k</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-primary-500/10 rounded-lg flex items-center justify-center">
                <Shield className="w-6 h-6 text-primary-500" />
              </div>
              <div>
                <h4 className="font-semibold text-white">Bảo hành chính hãng</h4>
                <p className="text-sm">Toàn quốc</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-primary-500/10 rounded-lg flex items-center justify-center">
                <CreditCard className="w-6 h-6 text-primary-500" />
              </div>
              <div>
                <h4 className="font-semibold text-white">Thanh toán linh hoạt</h4>
                <p className="text-sm">Nhiều phương thức</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-primary-500/10 rounded-lg flex items-center justify-center">
                <HeadphonesIcon className="w-6 h-6 text-primary-500" />
              </div>
              <div>
                <h4 className="font-semibold text-white">Hỗ trợ 24/7</h4>
                <p className="text-sm">Tư vấn nhiệt tình</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* About */}
          <div>
            <div className="flex items-center space-x-2 mb-4">
              <div className="w-10 h-10 bg-gradient-primary rounded-lg flex items-center justify-center text-white font-bold text-xl">
                K
              </div>
              <span className="text-2xl font-bold text-white">K-Shop</span>
            </div>
            <p className="text-sm mb-4">
              Cửa hàng điện tử uy tín hàng đầu Việt Nam. Chuyên cung cấp các sản phẩm công nghệ chính hãng, giá tốt nhất thị trường.
            </p>
            <div className="flex space-x-3">
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-primary-500 rounded-lg flex items-center justify-center transition-colors">
                <Facebook className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-primary-500 rounded-lg flex items-center justify-center transition-colors">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-primary-500 rounded-lg flex items-center justify-center transition-colors">
                <Twitter className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-gray-800 hover:bg-primary-500 rounded-lg flex items-center justify-center transition-colors">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Website Links */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Website Links</h3>
            <ul className="space-y-2">
              <li><Link to="/" className="hover:text-primary-500 transition-colors">Trang chủ</Link></li>
              <li><Link to="/products" className="hover:text-primary-500 transition-colors">Sản phẩm</Link></li>
              <li><Link to="/about" className="hover:text-primary-500 transition-colors">Giới thiệu</Link></li>
              <li><Link to="/contact" className="hover:text-primary-500 transition-colors">Liên hệ</Link></li>
              <li><Link to="/blog" className="hover:text-primary-500 transition-colors">Blog</Link></li>
            </ul>
          </div>

          {/* Dịch vụ */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Dịch vụ</h3>
            <ul className="space-y-2">
              <li><Link to="/warranty" className="hover:text-primary-500 transition-colors">Chính sách bảo hành</Link></li>
              <li><Link to="/return" className="hover:text-primary-500 transition-colors">Đổi trả hàng</Link></li>
              <li><Link to="/delivery" className="hover:text-primary-500 transition-colors">Vận chuyển</Link></li>
              <li><Link to="/payment" className="hover:text-primary-500 transition-colors">Thanh toán</Link></li>
              <li><Link to="/installment" className="hover:text-primary-500 transition-colors">Trả góp 0%</Link></li>
            </ul>
          </div>

          {/* Ngôn ngữ & Liên hệ */}
          <div>
            <h3 className="text-white font-semibold text-lg mb-4">Liên hệ</h3>
            <ul className="space-y-3">
              <li className="flex items-start space-x-2">
                <MapPin className="w-5 h-5 text-primary-500 flex-shrink-0 mt-0.5" />
                <span className="text-sm">123 Nguyễn Huệ, Q.1, TP. Hồ Chí Minh</span>
              </li>
              <li className="flex items-center space-x-2">
                <Phone className="w-5 h-5 text-primary-500 flex-shrink-0" />
                <a href="tel:1900xxxx" className="text-sm hover:text-primary-500 transition-colors">1900 xxxx</a>
              </li>
              <li className="flex items-center space-x-2">
                <Mail className="w-5 h-5 text-primary-500 flex-shrink-0" />
                <a href="mailto:support@kshop.vn" className="text-sm hover:text-primary-500 transition-colors">support@kshop.vn</a>
              </li>
            </ul>

            <div className="mt-6">
              <h4 className="text-white font-semibold mb-2">Ngôn ngữ</h4>
              <div className="flex space-x-2">
                <button className="px-4 py-2 bg-primary-500 text-white rounded-lg text-sm font-medium">
                  Tiếng Việt
                </button>
                <button className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm transition-colors">
                  English
                </button>
                <button className="px-4 py-2 bg-gray-800 hover:bg-gray-700 rounded-lg text-sm transition-colors">
                  Français
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Footer */}
      <div className="border-t border-gray-800">
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <p className="text-sm text-gray-400">
              © {currentYear} K-Shop. All rights reserved. Made with ❤️ in Vietnam
            </p>
            <div className="flex items-center space-x-4 text-sm">
              <Link to="/terms" className="hover:text-primary-500 transition-colors">Điều khoản</Link>
              <span className="text-gray-600">•</span>
              <Link to="/privacy" className="hover:text-primary-500 transition-colors">Chính sách</Link>
              <span className="text-gray-600">•</span>
              <Link to="/cookies" className="hover:text-primary-500 transition-colors">Cookies</Link>
            </div>
            <div className="flex items-center space-x-2">
              <span className="text-sm text-gray-400">Phương thức thanh toán:</span>
              <div className="flex space-x-1">
                <div className="w-8 h-6 bg-gray-800 rounded flex items-center justify-center text-xs">💳</div>
                <div className="w-8 h-6 bg-gray-800 rounded flex items-center justify-center text-xs">🏦</div>
                <div className="w-8 h-6 bg-gray-800 rounded flex items-center justify-center text-xs">📱</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
