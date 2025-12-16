import { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { ShoppingCart, Heart, Share2, Minus, Plus, Shield, Truck, RefreshCw, Star } from 'lucide-react';
import { useCart } from '../contexts/CartContext';
import { products } from '../data/products';
import { formatCurrency } from '../utils/helpers';
import ProductCard from '../components/ProductCard';

const ProductDetailPage = () => {
  const { slug } = useParams();
  const product = products.find(p => p.slug === slug);
  const { addToCart } = useCart();

  const [selectedImage, setSelectedImage] = useState(0);
  const [quantity, setQuantity] = useState(1);
  const [selectedColor, setSelectedColor] = useState(product?.colors?.[0]);
  const [selectedStorage, setSelectedStorage] = useState(product?.storage?.[0]);
  const [activeTab, setActiveTab] = useState('description');
  const [showToast, setShowToast] = useState(false);

  if (!product) {
    return (
      <div className="container mx-auto px-4 py-12 text-center">
        <h2 className="text-2xl font-bold mb-4">Sản phẩm không tồn tại</h2>
        <Link to="/" className="btn-primary">Về trang chủ</Link>
      </div>
    );
  }

  const relatedProducts = products.filter(p => 
    p.category === product.category && p.id !== product.id
  ).slice(0, 4);

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedColor, selectedStorage);
    setShowToast(true);
    setTimeout(() => setShowToast(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(product, quantity, selectedColor, selectedStorage);
    window.location.href = '/cart';
  };

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm mb-6">
          <Link to="/" className="text-gray-500 hover:text-primary-500">Trang chủ</Link>
          <span className="text-gray-400">/</span>
          <Link to={`/category/${product.category}`} className="text-gray-500 hover:text-primary-500">
            {product.category}
          </Link>
          <span className="text-gray-400">/</span>
          <span className="font-semibold">{product.name}</span>
        </nav>

        {/* Product Detail */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-12">
          {/* Image Gallery */}
          <div>
            <div className="card overflow-hidden mb-4">
              <div className="relative bg-gray-100 dark:bg-gray-800 aspect-square">
                <img
                  src={product.images[selectedImage]}
                  alt={product.name}
                  className="w-full h-full object-cover"
                />
                <button className="absolute top-4 right-4 w-12 h-12 bg-white dark:bg-gray-800 rounded-full flex items-center justify-center shadow-lg hover:bg-primary-500 hover:text-white transition-all">
                  <Heart className="w-6 h-6" />
                </button>
              </div>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {product.images.map((image, index) => (
                <button
                  key={index}
                  onClick={() => setSelectedImage(index)}
                  className={`card overflow-hidden ${
                    selectedImage === index ? 'ring-2 ring-primary-500' : ''
                  }`}
                >
                  <div className="aspect-square">
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Product Info */}
          <div>
            <div className="card p-8">
              <div className="mb-4">
                <span className="text-sm text-gray-500">SKU: PRD{product.id.toString().padStart(5, '0')}</span>
              </div>
              
              <h1 className="text-3xl font-bold mb-4">{product.name}</h1>

              {/* Rating */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating)
                          ? 'text-yellow-400 fill-yellow-400'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-gray-600 dark:text-gray-400">
                  {product.rating} ({product.reviews} đánh giá)
                </span>
              </div>

              {/* Price */}
              <div className="mb-6">
                <div className="flex items-baseline space-x-3 mb-2">
                  <span className="text-4xl font-bold text-secondary-500">
                    {formatCurrency(product.price)}
                  </span>
                  {product.originalPrice > product.price && (
                    <span className="text-xl text-gray-400 line-through">
                      {formatCurrency(product.originalPrice)}
                    </span>
                  )}
                </div>
                {product.originalPrice > product.price && (
                  <div className="inline-block bg-secondary-100 dark:bg-secondary-900/30 text-secondary-600 dark:text-secondary-400 px-3 py-1 rounded-full text-sm font-semibold">
                    Tiết kiệm {formatCurrency(product.originalPrice - product.price)}
                  </div>
                )}
              </div>

              {/* Description */}
              <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                {product.description}
              </p>

              {/* Color Selection */}
              {product.colors && product.colors.length > 0 && (
                <div className="mb-6">
                  <label className="block font-semibold mb-3">
                    Màu sắc: <span className="text-primary-500">{selectedColor}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.colors.map((color) => (
                      <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={`px-4 py-2 border-2 rounded-lg font-medium transition-all ${
                          selectedColor === color
                            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-500'
                            : 'border-gray-300 dark:border-gray-700 hover:border-primary-300'
                        }`}
                      >
                        {color}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Storage Selection */}
              {product.storage && product.storage.length > 0 && (
                <div className="mb-6">
                  <label className="block font-semibold mb-3">
                    Dung lượng: <span className="text-primary-500">{selectedStorage}</span>
                  </label>
                  <div className="flex flex-wrap gap-2">
                    {product.storage.map((storage) => (
                      <button
                        key={storage}
                        onClick={() => setSelectedStorage(storage)}
                        className={`px-4 py-2 border-2 rounded-lg font-medium transition-all ${
                          selectedStorage === storage
                            ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20 text-primary-500'
                            : 'border-gray-300 dark:border-gray-700 hover:border-primary-300'
                        }`}
                      >
                        {storage}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Quantity */}
              <div className="mb-6">
                <label className="block font-semibold mb-3">Số lượng:</label>
                <div className="flex items-center space-x-4">
                  <div className="flex items-center border-2 border-gray-300 dark:border-gray-700 rounded-lg">
                    <button
                      onClick={() => setQuantity(Math.max(1, quantity - 1))}
                      className="p-3 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    >
                      <Minus className="w-5 h-5" />
                    </button>
                    <input
                      type="number"
                      value={quantity}
                      onChange={(e) => setQuantity(Math.max(1, parseInt(e.target.value) || 1))}
                      className="w-16 text-center font-semibold bg-transparent outline-none"
                    />
                    <button
                      onClick={() => setQuantity(quantity + 1)}
                      className="p-3 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                    >
                      <Plus className="w-5 h-5" />
                    </button>
                  </div>
                  <span className="text-gray-600 dark:text-gray-400">
                    {product.stock} sản phẩm có sẵn
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="grid grid-cols-2 gap-4 mb-6">
                <button onClick={handleAddToCart} className="btn-outline flex items-center justify-center space-x-2">
                  <ShoppingCart className="w-5 h-5" />
                  <span>Thêm vào giỏ</span>
                </button>
                <button onClick={handleBuyNow} className="btn-secondary flex items-center justify-center space-x-2">
                  <span>Mua ngay</span>
                </button>
              </div>

              <button className="w-full flex items-center justify-center space-x-2 py-3 border-2 border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors">
                <Share2 className="w-5 h-5" />
                <span>Chia sẻ sản phẩm</span>
              </button>

              {/* Features */}
              <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-gray-200 dark:border-gray-700">
                <div className="text-center">
                  <Shield className="w-8 h-8 mx-auto mb-2 text-primary-500" />
                  <p className="text-sm font-medium">Bảo hành chính hãng</p>
                </div>
                <div className="text-center">
                  <Truck className="w-8 h-8 mx-auto mb-2 text-primary-500" />
                  <p className="text-sm font-medium">Miễn phí vận chuyển</p>
                </div>
                <div className="text-center">
                  <RefreshCw className="w-8 h-8 mx-auto mb-2 text-primary-500" />
                  <p className="text-sm font-medium">Đổi trả 7 ngày</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div className="card mb-12">
          <div className="border-b border-gray-200 dark:border-gray-700">
            <div className="flex space-x-8 px-8">
              {['description', 'specifications', 'reviews'].map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`py-4 font-semibold border-b-2 transition-colors ${
                    activeTab === tab
                      ? 'border-primary-500 text-primary-500'
                      : 'border-transparent hover:text-primary-500'
                  }`}
                >
                  {tab === 'description' && 'Mô tả'}
                  {tab === 'specifications' && 'Thông số kỹ thuật'}
                  {tab === 'reviews' && 'Đánh giá'}
                </button>
              ))}
            </div>
          </div>

          <div className="p-8">
            {activeTab === 'description' && (
              <div>
                <h3 className="text-2xl font-bold mb-4">Mô tả sản phẩm</h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {product.description}
                </p>
              </div>
            )}

            {activeTab === 'specifications' && (
              <div>
                <h3 className="text-2xl font-bold mb-4">Thông số kỹ thuật</h3>
                <table className="w-full">
                  <tbody>
                    {Object.entries(product.specifications).map(([key, value], index) => (
                      <tr
                        key={key}
                        className={index % 2 === 0 ? 'bg-gray-50 dark:bg-gray-800' : ''}
                      >
                        <td className="py-3 px-4 font-semibold w-1/3">{key}</td>
                        <td className="py-3 px-4 text-gray-600 dark:text-gray-400">{value}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}

            {activeTab === 'reviews' && (
              <div>
                <h3 className="text-2xl font-bold mb-6">Đánh giá khách hàng</h3>
                <div className="space-y-6">
                  {[1, 2, 3].map((review) => (
                    <div key={review} className="border-b border-gray-200 dark:border-gray-700 pb-6">
                      <div className="flex items-center space-x-4 mb-3">
                        <img
                          src={`https://ui-avatars.com/api/?name=User${review}&background=3b82f6&color=fff`}
                          alt={`User ${review}`}
                          className="w-12 h-12 rounded-full"
                        />
                        <div>
                          <p className="font-semibold">Người dùng {review}</p>
                          <div className="flex items-center">
                            {[...Array(5)].map((_, i) => (
                              <Star
                                key={i}
                                className={`w-4 h-4 ${
                                  i < 5 ? 'text-yellow-400 fill-yellow-400' : 'text-gray-300'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                      <p className="text-gray-600 dark:text-gray-400">
                        Sản phẩm rất tốt, đáng tiền. Giao hàng nhanh, đóng gói cẩn thận. Sẽ ủng hộ shop lần sau!
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <h2 className="text-3xl font-bold mb-8">Sản phẩm tương tự</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {relatedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Toast */}
      {showToast && (
        <div className="fixed bottom-4 right-4 z-50 bg-green-500 text-white px-6 py-3 rounded-lg shadow-xl animate-slide-up">
          ✓ Đã thêm vào giỏ hàng
        </div>
      )}
    </div>
  );
};

export default ProductDetailPage;
