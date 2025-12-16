import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight, ArrowRight } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, categories, banners } from '../data/products';

const HomePage = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  // Auto-play banner
  useEffect(() => {
    if (!autoplay) return;
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % banners.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [autoplay]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % banners.length);
    setAutoplay(false);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + banners.length) % banners.length);
    setAutoplay(false);
  };

  const featuredProducts = products.slice(0, 8);
  const newProducts = products.slice(0, 4);

  return (
    <div className="min-h-screen">
      {/* Hero Banner Slider */}
      <section className="relative h-[400px] md:h-[500px] overflow-hidden">
        {banners.map((banner, index) => (
          <div
            key={banner.id}
            className={`absolute inset-0 transition-all duration-700 ${
              index === currentSlide 
                ? 'opacity-100 translate-x-0' 
                : index < currentSlide
                ? 'opacity-0 -translate-x-full'
                : 'opacity-0 translate-x-full'
            }`}
          >
            <div 
              className="relative h-full bg-gradient-to-r from-primary-600 to-primary-800 overflow-hidden"
              style={{
                backgroundImage: `url(${banner.image})`,
                backgroundSize: 'cover',
                backgroundPosition: 'center',
              }}
            >
              {/* Overlay */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-black/30"></div>
              
              {/* Content */}
              <div className="container mx-auto px-4 h-full">
                <div className="flex items-center h-full">
                  <div className="max-w-2xl text-white animate-slide-up">
                    {banner.badge && (
                      <div className="inline-block bg-secondary-500 px-4 py-2 rounded-full text-sm font-bold mb-4 animate-float">
                        {banner.badge}
                      </div>
                    )}
                    <h1 className="text-4xl md:text-6xl font-bold mb-4 leading-tight">
                      {banner.title}
                    </h1>
                    <p className="text-xl md:text-2xl mb-8 opacity-90">
                      {banner.subtitle}
                    </p>
                    <button className="btn-secondary text-lg">
                      {banner.cta} <ArrowRight className="inline w-5 h-5 ml-2" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Decorative Elements */}
              <div className="absolute bottom-0 right-0 w-1/2 h-full opacity-20">
                <div className="absolute bottom-10 right-10 w-64 h-64 bg-white rounded-full blur-3xl"></div>
                <div className="absolute top-20 right-32 w-48 h-48 bg-secondary-500 rounded-full blur-3xl"></div>
              </div>
            </div>
          </div>
        ))}

        {/* Navigation Arrows */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-white/30 transition-all z-10"
        >
          <ChevronLeft className="w-6 h-6 text-white" />
        </button>
        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 glass rounded-full flex items-center justify-center hover:bg-white/30 transition-all z-10"
        >
          <ChevronRight className="w-6 h-6 text-white" />
        </button>

        {/* Dots Navigation */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex space-x-2 z-10">
          {banners.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setCurrentSlide(index);
                setAutoplay(false);
              }}
              className={`h-2 rounded-full transition-all ${
                index === currentSlide 
                  ? 'w-8 bg-white' 
                  : 'w-2 bg-white/50 hover:bg-white/75'
              }`}
            />
          ))}
        </div>
      </section>

      <div className="container mx-auto px-4">
        {/* Categories */}
        <section className="py-12">
          <div className="flex items-center justify-between mb-8">
            <h2 className="text-3xl font-bold">Danh mục nổi bật</h2>
            <Link to="/categories" className="text-primary-500 hover:text-primary-600 font-semibold flex items-center">
              Xem tất cả <ArrowRight className="w-5 h-5 ml-1" />
            </Link>
          </div>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4">
            {categories.map((category) => (
              <Link
                key={category.id}
                to={`/category/${category.id}`}
                className="card p-6 text-center hover:scale-105 transition-transform group"
              >
                <div className="text-5xl mb-3 group-hover:scale-110 transition-transform">
                  {category.icon}
                </div>
                <h3 className="font-semibold mb-1 text-sm">{category.name}</h3>
                <p className="text-xs text-gray-500">{category.count} sản phẩm</p>
              </Link>
            ))}
          </div>
        </section>

        {/* Flash Sale */}
        <section className="py-12">
          <div className="glass rounded-2xl p-8 bg-gradient-to-r from-secondary-50 to-primary-50 dark:from-gray-800 dark:to-gray-800">
            <div className="flex items-center justify-between mb-6">
              <div className="flex items-center space-x-4">
                <h2 className="text-3xl font-bold">⚡ Flash Sale</h2>
                <div className="flex items-center space-x-2 text-white">
                  <div className="bg-secondary-500 px-3 py-2 rounded-lg font-bold">12</div>
                  <span>:</span>
                  <div className="bg-secondary-500 px-3 py-2 rounded-lg font-bold">34</div>
                  <span>:</span>
                  <div className="bg-secondary-500 px-3 py-2 rounded-lg font-bold">56</div>
                </div>
              </div>
              <Link to="/flash-sale" className="text-primary-500 hover:text-primary-600 font-semibold flex items-center">
                Xem tất cả <ArrowRight className="w-5 h-5 ml-1" />
              </Link>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {newProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        </section>

        {/* Featured Products */}
        <section className="py-12">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h2 className="text-3xl font-bold mb-2">Sản phẩm nổi bật</h2>
              <p className="text-gray-600 dark:text-gray-400">
                Phong cách sống, công nghệ dẫn đầu
              </p>
            </div>
            <Link to="/products" className="text-primary-500 hover:text-primary-600 font-semibold flex items-center">
              Xem tất cả <ArrowRight className="w-5 h-5 ml-1" />
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>

        {/* Promo Banner */}
        <section className="py-12">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Link to="/category/laptop" className="relative h-64 rounded-2xl overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1603302576837-37561b2e2302?w=800"
                alt="Laptop"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex items-center">
                <div className="p-8 text-white">
                  <h3 className="text-3xl font-bold mb-2">Laptop Gaming</h3>
                  <p className="text-lg mb-4">Giảm đến 10 triệu</p>
                  <button className="btn-secondary">Xem ngay</button>
                </div>
              </div>
            </Link>
            <Link to="/category/smartphone" className="relative h-64 rounded-2xl overflow-hidden group">
              <img
                src="https://images.unsplash.com/photo-1632661674596-df8be070a5c5?w=800"
                alt="Smartphone"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/70 to-transparent flex items-center">
                <div className="p-8 text-white">
                  <h3 className="text-3xl font-bold mb-2">Smartphone</h3>
                  <p className="text-lg mb-4">Thu cũ đổi mới</p>
                  <button className="btn-primary">Khám phá</button>
                </div>
              </div>
            </Link>
          </div>
        </section>

        {/* Why Choose Us */}
        <section className="py-12">
          <h2 className="text-3xl font-bold text-center mb-12">Tại sao chọn K-Shop?</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl animate-float">
                ✓
              </div>
              <h3 className="font-bold text-xl mb-2">Chính hãng 100%</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Cam kết sản phẩm chính hãng, có tem bảo hành
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-secondary rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl animate-float" style={{ animationDelay: '0.2s' }}>
                🚚
              </div>
              <h3 className="font-bold text-xl mb-2">Giao hàng nhanh</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Giao hàng trong 2h nội thành, miễn phí từ 500k
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-primary rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl animate-float" style={{ animationDelay: '0.4s' }}>
                💰
              </div>
              <h3 className="font-bold text-xl mb-2">Giá tốt nhất</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Hoàn tiền nếu tìm thấy giá rẻ hơn
              </p>
            </div>
            <div className="text-center">
              <div className="w-20 h-20 bg-gradient-secondary rounded-full mx-auto mb-4 flex items-center justify-center text-white text-3xl animate-float" style={{ animationDelay: '0.6s' }}>
                🎧
              </div>
              <h3 className="font-bold text-xl mb-2">Hỗ trợ 24/7</h3>
              <p className="text-gray-600 dark:text-gray-400">
                Đội ngũ tư vấn nhiệt tình, chuyên nghiệp
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
};

export default HomePage;
