import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Filter, X, ChevronDown, Grid, List } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import { products, categories, brands } from '../data/products';

const CategoryPage = () => {
  const { categoryId } = useParams();
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [showFilters, setShowFilters] = useState(false);
  const [viewMode, setViewMode] = useState('grid');
  
  // Filter states
  const [selectedBrands, setSelectedBrands] = useState([]);
  const [priceRange, setPriceRange] = useState({ min: 0, max: 100000000 });
  const [sortBy, setSortBy] = useState('featured');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 12;

  const category = categories.find(cat => cat.id === categoryId);

  useEffect(() => {
    let filtered = products;

    // Filter by category
    if (categoryId) {
      filtered = filtered.filter(p => p.category === categoryId);
    }

    // Filter by brands
    if (selectedBrands.length > 0) {
      filtered = filtered.filter(p => selectedBrands.includes(p.brand));
    }

    // Filter by price range
    filtered = filtered.filter(
      p => p.price >= priceRange.min && p.price <= priceRange.max
    );

    // Sort
    switch (sortBy) {
      case 'price-asc':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-desc':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'name-asc':
        filtered.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'newest':
        filtered.sort((a, b) => b.id - a.id);
        break;
      default:
        // featured - keep original order
        break;
    }

    setFilteredProducts(filtered);
    setCurrentPage(1);
  }, [categoryId, selectedBrands, priceRange, sortBy]);

  const toggleBrand = (brand) => {
    setSelectedBrands(prev =>
      prev.includes(brand)
        ? prev.filter(b => b !== brand)
        : [...prev, brand]
    );
  };

  const resetFilters = () => {
    setSelectedBrands([]);
    setPriceRange({ min: 0, max: 100000000 });
    setSortBy('featured');
  };

  // Pagination
  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedProducts = filteredProducts.slice(startIndex, startIndex + itemsPerPage);

  return (
    <div className="min-h-screen">
      <div className="container mx-auto px-4 py-8">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm mb-6">
          <Link to="/" className="text-gray-500 hover:text-primary-500">Trang chủ</Link>
          <span className="text-gray-400">/</span>
          <Link to="/categories" className="text-gray-500 hover:text-primary-500">Danh mục</Link>
          {category && (
            <>
              <span className="text-gray-400">/</span>
              <span className="font-semibold">{category.name}</span>
            </>
          )}
        </nav>

        {/* Category Header */}
        {category && (
          <div className="mb-8">
            <h1 className="text-4xl font-bold mb-2 flex items-center">
              <span className="text-5xl mr-4">{category.icon}</span>
              {category.name}
            </h1>
            <p className="text-gray-600 dark:text-gray-400">
              Có {filteredProducts.length} sản phẩm
            </p>
          </div>
        )}

        {/* Promo Banner */}
        <div className="mb-8 rounded-2xl overflow-hidden">
          <div className="relative h-48 bg-gradient-to-r from-secondary-500 to-secondary-600">
            <div className="absolute inset-0 flex items-center justify-between px-8">
              <div className="text-white">
                <div className="inline-block bg-white text-secondary-600 px-4 py-1 rounded-full text-sm font-bold mb-2">
                  Giảm giá đến 5.29 Triệu
                </div>
                <h2 className="text-3xl font-bold mb-2">Xiaomi Redmi Pad 2</h2>
                <p className="text-lg mb-4">Trả góp 0% • Giá chỉ từ 5.29 triệu</p>
                <button className="bg-white text-secondary-600 px-6 py-2 rounded-lg font-semibold hover:bg-gray-100 transition-colors">
                  Xem chi tiết
                </button>
              </div>
              <div className="hidden md:block">
                <div className="bg-white/10 backdrop-blur-lg rounded-2xl p-4 border border-white/20">
                  <p className="text-white text-sm mb-1">Hôm Nay Phiên Máy Hàng</p>
                  <p className="text-white text-3xl font-bold">500,000₫</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="btn-outline flex items-center space-x-2"
            >
              <Filter className="w-5 h-5" />
              <span>Lọc</span>
              {(selectedBrands.length > 0) && (
                <span className="bg-primary-500 text-white rounded-full px-2 py-0.5 text-xs">
                  {selectedBrands.length}
                </span>
              )}
            </button>
            
            {(selectedBrands.length > 0) && (
              <button
                onClick={resetFilters}
                className="text-sm text-gray-600 hover:text-primary-500 flex items-center space-x-1"
              >
                <X className="w-4 h-4" />
                <span>Xóa bộ lọc</span>
              </button>
            )}
          </div>

          <div className="flex items-center gap-4">
            {/* View Mode Toggle */}
            <div className="flex items-center border border-gray-300 dark:border-gray-700 rounded-lg overflow-hidden">
              <button
                onClick={() => setViewMode('grid')}
                className={`p-2 ${viewMode === 'grid' ? 'bg-primary-500 text-white' : 'bg-white dark:bg-gray-800'}`}
              >
                <Grid className="w-5 h-5" />
              </button>
              <button
                onClick={() => setViewMode('list')}
                className={`p-2 ${viewMode === 'list' ? 'bg-primary-500 text-white' : 'bg-white dark:bg-gray-800'}`}
              >
                <List className="w-5 h-5" />
              </button>
            </div>

            {/* Sort Dropdown */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="input-field py-2"
            >
              <option value="featured">Nổi bật</option>
              <option value="newest">Mới nhất</option>
              <option value="price-asc">Giá: Thấp đến cao</option>
              <option value="price-desc">Giá: Cao đến thấp</option>
              <option value="name-asc">Tên: A-Z</option>
            </select>
          </div>
        </div>

        <div className="flex gap-6">
          {/* Sidebar Filters */}
          <aside 
            className={`${
              showFilters ? 'block' : 'hidden'
            } md:block w-full md:w-64 flex-shrink-0`}
          >
            <div className="card p-6 sticky top-36">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-lg">Bộ lọc</h3>
                <button
                  onClick={() => setShowFilters(false)}
                  className="md:hidden"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Brand Filter */}
              <div className="mb-6">
                <h4 className="font-semibold mb-3 flex items-center justify-between">
                  Thương hiệu
                  <ChevronDown className="w-4 h-4" />
                </h4>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {brands.map((brand) => (
                    <label key={brand.id} className="flex items-center space-x-2 cursor-pointer hover:text-primary-500">
                      <input
                        type="checkbox"
                        checked={selectedBrands.includes(brand.name)}
                        onChange={() => toggleBrand(brand.name)}
                        className="rounded border-gray-300 text-primary-500 focus:ring-primary-500"
                      />
                      <span className="text-sm">{brand.logo} {brand.name}</span>
                    </label>
                  ))}
                </div>
              </div>

              {/* Price Range */}
              <div className="mb-6">
                <h4 className="font-semibold mb-3 flex items-center justify-between">
                  Khoảng giá
                  <ChevronDown className="w-4 h-4" />
                </h4>
                <div className="space-y-3">
                  <div>
                    <label className="text-sm text-gray-600 dark:text-gray-400">Từ</label>
                    <input
                      type="number"
                      value={priceRange.min}
                      onChange={(e) => setPriceRange(prev => ({ ...prev, min: Number(e.target.value) }))}
                      className="input-field text-sm mt-1"
                      placeholder="0"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-gray-600 dark:text-gray-400">Đến</label>
                    <input
                      type="number"
                      value={priceRange.max}
                      onChange={(e) => setPriceRange(prev => ({ ...prev, max: Number(e.target.value) }))}
                      className="input-field text-sm mt-1"
                      placeholder="100000000"
                    />
                  </div>
                </div>
              </div>

              {/* Quick Price Filters */}
              <div className="space-y-2">
                <button
                  onClick={() => setPriceRange({ min: 0, max: 5000000 })}
                  className="w-full text-left text-sm py-2 px-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  Dưới 5 triệu
                </button>
                <button
                  onClick={() => setPriceRange({ min: 5000000, max: 15000000 })}
                  className="w-full text-left text-sm py-2 px-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  5 - 15 triệu
                </button>
                <button
                  onClick={() => setPriceRange({ min: 15000000, max: 30000000 })}
                  className="w-full text-left text-sm py-2 px-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  15 - 30 triệu
                </button>
                <button
                  onClick={() => setPriceRange({ min: 30000000, max: 100000000 })}
                  className="w-full text-left text-sm py-2 px-3 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
                >
                  Trên 30 triệu
                </button>
              </div>

              {/* Apply Button */}
              <button 
                onClick={resetFilters}
                className="w-full btn-outline mt-6"
              >
                Đặt lại bộ lọc
              </button>
            </div>
          </aside>

          {/* Products Grid */}
          <div className="flex-1">
            {paginatedProducts.length > 0 ? (
              <>
                <div className={`grid gap-6 ${
                  viewMode === 'grid' 
                    ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
                    : 'grid-cols-1'
                }`}>
                  {paginatedProducts.map((product) => (
                    <ProductCard key={product.id} product={product} />
                  ))}
                </div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <div className="flex items-center justify-center space-x-2 mt-12">
                    <button
                      onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                      disabled={currentPage === 1}
                      className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Trước
                    </button>
                    {[...Array(totalPages)].map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentPage(i + 1)}
                        className={`px-4 py-2 rounded-lg ${
                          currentPage === i + 1
                            ? 'bg-primary-500 text-white'
                            : 'border border-gray-300 dark:border-gray-700 hover:bg-gray-100 dark:hover:bg-gray-800'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                    <button
                      onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                      disabled={currentPage === totalPages}
                      className="px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
                    >
                      Sau
                    </button>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-12">
                <div className="text-6xl mb-4">🔍</div>
                <h3 className="text-2xl font-bold mb-2">Không tìm thấy sản phẩm</h3>
                <p className="text-gray-600 dark:text-gray-400 mb-4">
                  Thử điều chỉnh bộ lọc hoặc tìm kiếm khác
                </p>
                <button onClick={resetFilters} className="btn-primary">
                  Đặt lại bộ lọc
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default CategoryPage;
