import { useState } from 'react';
import { X, Eye, EyeOff } from 'lucide-react';

// Google Sign In Modal (Mock UI)
export const GoogleSignInModal = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(1); // 1: email, 2: password

  if (!isOpen) return null;

  const handleEmailSubmit = (e) => {
    e.preventDefault();
    if (email) {
      setStep(2);
    }
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    // Giả lập đăng nhập thành công
    setTimeout(() => {
      alert('✅ Đăng nhập với Google thành công! (Giao diện demo)');
      onClose();
      setStep(1);
      setEmail('');
      setPassword('');
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-md overflow-hidden animate-scale-up">
        {/* Header */}
        <div className="relative p-6 border-b border-gray-200">
          <button
            onClick={() => {
              onClose();
              setStep(1);
              setEmail('');
              setPassword('');
            }}
            className="absolute top-4 right-4 text-gray-400 hover:text-gray-600 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
          
          <div className="flex flex-col items-center">
            <svg width="48" height="48" viewBox="0 0 48 48" className="mb-3">
              <path fill="#4285F4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z"/>
              <path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z"/>
              <path fill="#FBBC05" d="M11.69 28.18C11.25 26.86 11 25.45 11 24s.25-2.86.69-4.18v-5.7H4.34C2.85 17.09 2 20.45 2 24c0 3.55.85 6.91 2.34 9.88l7.35-5.7z"/>
              <path fill="#EA4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z"/>
            </svg>
            <h2 className="text-2xl font-normal text-gray-800">Đăng nhập</h2>
            <p className="text-sm text-gray-600 mt-1">Sử dụng Tài khoản Google của bạn</p>
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          {step === 1 ? (
            <form onSubmit={handleEmailSubmit} className="space-y-5">
              <div>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email hoặc số điện thoại"
                  className="w-full px-4 py-3 border border-gray-300 rounded hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                  required
                  autoFocus
                />
              </div>
              
              <button
                type="button"
                className="text-sm text-blue-600 hover:text-blue-700 font-medium"
              >
                Bạn quên địa chỉ email?
              </button>

              <p className="text-xs text-gray-600 leading-relaxed">
                Không phải máy tính của bạn? Hãy sử dụng Chế độ Khách để đăng nhập một cách riêng tư.{' '}
                <a href="#" className="text-blue-600 hover:underline">Tìm hiểu thêm</a>
              </p>

              <div className="flex items-center justify-between pt-4">
                <button
                  type="button"
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  Tạo tài khoản
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded font-medium transition-colors"
                >
                  Tiếp theo
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={handlePasswordSubmit} className="space-y-5">
              <div className="flex items-center space-x-3 mb-6">
                <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center text-white font-semibold">
                  {email.charAt(0).toUpperCase()}
                </div>
                <div>
                  <p className="font-medium text-gray-800">{email}</p>
                  <button
                    type="button"
                    onClick={() => setStep(1)}
                    className="text-xs text-blue-600 hover:underline"
                  >
                    Đổi tài khoản
                  </button>
                </div>
              </div>

              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Nhập mật khẩu của bạn"
                  className="w-full px-4 py-3 pr-12 border border-gray-300 rounded hover:border-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                  required
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
                </button>
              </div>

              <label className="flex items-center space-x-2 cursor-pointer">
                <input
                  type="checkbox"
                  className="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
                />
                <span className="text-sm text-gray-700">Hiển thị mật khẩu</span>
              </label>

              <div className="flex items-center justify-between pt-4">
                <button
                  type="button"
                  className="text-sm text-blue-600 hover:text-blue-700 font-medium"
                >
                  Quên mật khẩu?
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded font-medium transition-colors"
                >
                  Tiếp theo
                </button>
              </div>
            </form>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200">
          <div className="flex items-center justify-between text-xs text-gray-600">
            <select className="bg-transparent border-none text-xs cursor-pointer hover:bg-gray-100 rounded px-2 py-1">
              <option>Tiếng Việt</option>
              <option>English (US)</option>
            </select>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-gray-800">Trợ giúp</a>
              <a href="#" className="hover:text-gray-800">Bảo mật</a>
              <a href="#" className="hover:text-gray-800">Điều khoản</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

// Facebook Login Modal (Mock UI)
export const FacebookLoginModal = ({ isOpen, onClose }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    // Giả lập đăng nhập thành công
    setTimeout(() => {
      alert('✅ Đăng nhập với Facebook thành công! (Giao diện demo)');
      onClose();
      setEmail('');
      setPassword('');
    }, 500);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="bg-white rounded-lg shadow-2xl w-full max-w-md overflow-hidden animate-scale-up">
        {/* Header */}
        <div className="relative bg-[#1877F2] p-4">
          <button
            onClick={() => {
              onClose();
              setEmail('');
              setPassword('');
            }}
            className="absolute top-3 right-3 text-white/80 hover:text-white transition-colors"
          >
            <X className="w-6 h-6" />
          </button>
          
          <div className="flex flex-col items-center py-2">
            <svg width="48" height="48" viewBox="0 0 48 48" className="mb-2">
              <path fill="white" d="M48 24C48 10.745 37.255 0 24 0S0 10.745 0 24c0 11.979 8.776 21.908 20.25 23.708v-16.77h-6.094V24h6.094v-5.288c0-6.014 3.583-9.337 9.065-9.337 2.625 0 5.372.469 5.372.469v5.906h-3.026c-2.981 0-3.911 1.85-3.911 3.75V24h6.656l-1.064 6.938H27.75v16.77C39.224 45.908 48 35.978 48 24z"/>
            </svg>
            <h2 className="text-white text-xl font-normal">Đăng nhập vào Facebook</h2>
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <input
                type="text"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email hoặc số điện thoại"
                className="w-full px-4 py-3 border border-gray-300 rounded-md focus:border-[#1877F2] focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                required
                autoFocus
              />
            </div>

            <div className="relative">
              <input
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Mật khẩu"
                className="w-full px-4 py-3 pr-12 border border-gray-300 rounded-md focus:border-[#1877F2] focus:ring-2 focus:ring-blue-100 outline-none transition-all"
                required
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
              >
                {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
              </button>
            </div>

            <button
              type="submit"
              className="w-full py-3 bg-[#1877F2] hover:bg-[#166FE5] text-white font-semibold rounded-md transition-colors text-lg"
            >
              Đăng nhập
            </button>

            <div className="text-center">
              <a href="#" className="text-sm text-[#1877F2] hover:underline">
                Quên mật khẩu?
              </a>
            </div>

            <div className="relative my-6">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-300"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-white text-gray-500">hoặc</span>
              </div>
            </div>

            <button
              type="button"
              className="w-full py-3 bg-[#42B72A] hover:bg-[#36A420] text-white font-semibold rounded-md transition-colors"
            >
              Tạo tài khoản mới
            </button>
          </form>

          <p className="text-xs text-gray-600 text-center mt-6 leading-relaxed">
            <strong>Tạo Trang</strong> dành cho người nổi tiếng, thương hiệu hoặc doanh nghiệp.
          </p>
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 text-center">
          <div className="flex justify-center flex-wrap gap-2 text-xs text-gray-600">
            <a href="#" className="hover:underline">Tiếng Việt</a>
            <span>·</span>
            <a href="#" className="hover:underline">English (US)</a>
            <span>·</span>
            <a href="#" className="hover:underline">中文(台灣)</a>
            <span>·</span>
            <a href="#" className="hover:underline">한국어</a>
            <span>·</span>
            <a href="#" className="hover:underline">日本語</a>
          </div>
          <div className="mt-3 text-xs text-gray-500">
            Meta © 2024
          </div>
        </div>
      </div>
    </div>
  );
};
