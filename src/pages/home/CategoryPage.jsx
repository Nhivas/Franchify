import React, { useState, useEffect, useContext, useRef } from 'react';
import {
  Menu, X, ChevronDown, ChevronUp, Search, Heart, Plus,
  Star, Share2, Play, User, Upload, CheckCircle,
  Instagram, Youtube, Linkedin, Twitter,
  Eye, ShoppingCart, Copy, Check, Minus, Plus as PlusIcon,
  Package, CreditCard, MapPin, Calendar, Download,
  Filter, Clock, CheckCircle2, Truck, Home,
  Phone, Mail, MessageCircle, ArrowLeft,
  HelpCircle
} from 'lucide-react';
import { CartContext } from '../../context/CartContext';
import { productsData } from '../../data/products';
import HomeHeader from '../../components/home/HomeHeader';
import HomeFooter from '../../components/home/HomeFooter';
import ShareProductModal from '../../components/common/ShareProductModal';
import ProductFilter from '../../components/home/ProductFilter';
const CategoryPage = ({ category, setCurrentPage, searchQuery, setSearchQuery, user }) => {
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [activeProductSlide, setActiveProductSlide] = useState(0);
  const [isCompanyDropdownOpen, setIsCompanyDropdownOpen] = useState(false);
  const [showAuth, setShowAuth] = useState(false);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [isFilterOpen, setIsFilterOpen] = useState(false);
  const [filters, setFilters] = useState({
    categories: [],
    brands: [],
    colors: [],
    sizes: [],
    discount: '',
    minPrice: '',
    maxPrice: ''
  });
  const [shareModalOpen, setShareModalOpen] = useState(false);
  const companyDropdownRef = useRef(null);
  // Add these state variables at the top of your component
  const [deliveryPincode, setDeliveryPincode] = useState('');
  const [deliveryInfo, setDeliveryInfo] = useState(null);

  // Add this function to handle checking delivery availability
  const checkDeliveryAvailability = (pincode) => {
    if (!pincode || pincode.length < 6) {
      alert('Please enter a valid pincode');
      return;
    }

    // Here you would typically make an API call to check delivery availability
    // For now, I'm just showing a mock response
    setDeliveryInfo({
      estimatedDays: '3-5',
      deliveryCharge: 'FREE',
      returnAvailable: true
    });
  };

  const { addToCart, addToWishlist } = React.useContext(CartContext);

  // Function to calculate GST-inclusive price
  const calculateGSTInclusivePrice = (price, category) => {
    // Get GST rate based on price and category
    let gstRate = 0.18; // Default 18%
    if (category === 'Clothing') {
      gstRate = price <= 2500 ? 0.05 : 0.18;
    }

    // Calculate GST-inclusive price
    return Math.round(price * (1 + gstRate));
  };

  // Function to calculate credits based on price (1/100th of the price)
  const calculateCredits = (price) => {
    return (price / 100).toFixed(2);
  };

  // Function to calculate GST rate based on product price and category
  const getGSTRate = (price, category) => {
    // For clothing items
    if (category === 'Clothing') {
      // Clothes up to ₹2,500 per piece → 5% GST
      if (price <= 2500) {
        return 0.05; // 5%
      }
      // Clothes above ₹2,500 per piece → 18% GST
      else {
        return 0.18; // 18%
      }
    }
    // For accessories and other items
    else {
      // For accessories like watches and handbags, using 18% GST
      // This can be adjusted based on specific GST rules for accessories
      return 0.18; // 18%
    }
  };

  // Filter products based on category
  const getFilteredProducts = () => {
    let products = [];

    if (category === 'all') {
      products = productsData;
    } else if (category === 'accessories') {
      products = productsData.filter(p => p.category === 'Accessories');
    } else if (category === 'mens') {
      products = productsData.filter(p => p.category === 'Clothing' &&
        (p.subCategory?.includes('Shirt') || p.subCategory?.includes('Jeans') ||
          p.subCategory?.includes('Pants') || p.subCategory?.includes('Jacket')));
    } else if (category === 'womens') {
      products = productsData.filter(p => p.category === 'Clothing' &&
        (p.subCategory?.includes('Dress') || p.subCategory?.includes('Skirt') ||
          p.subCategory?.includes('Blouse')));
    }

    // Apply additional filters
    if (filters.categories.length > 0) {
      products = products.filter(p =>
        filters.categories.some(cat => p.subCategory?.toLowerCase().includes(cat.toLowerCase()))
      );
    }

    if (filters.brands.length > 0) {
      products = products.filter(p =>
        filters.brands.includes(p.brandName?.toLowerCase())
      );
    }

    if (filters.colors.length > 0) {
      products = products.filter(p =>
        p.colors && filters.colors.some(color =>
          p.colors.toLowerCase().includes(color.toLowerCase())
        )
      );
    }

    if (filters.sizes.length > 0) {
      products = products.filter(p =>
        p.sizes && filters.sizes.some(size =>
          p.sizes.toLowerCase().includes(size.toLowerCase())
        )
      );
    }

    if (filters.discount) {
      const minDiscount = parseInt(filters.discount);
      products = products.filter(p => {
        const originalPrice = p.discountedPrice || p.price * 1.2; // Fallback if no discounted price
        const discount = Math.round((1 - p.price / originalPrice) * 100);
        return discount >= minDiscount;
      });
    }

    if (filters.minPrice) {
      products = products.filter(p => p.price >= parseInt(filters.minPrice));
    }

    if (filters.maxPrice) {
      products = products.filter(p => p.price <= parseInt(filters.maxPrice));
    }

    return products;
  };

  // Filter products based on search query
  const filteredProducts = getFilteredProducts().filter(product =>
    product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.brandName.toLowerCase().includes(searchQuery.toLowerCase()) ||
    product.type.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const getPageTitle = () => {
    switch (category) {
      case 'all': return 'All Products';
      case 'mens': return "Men's Fashion";
      case 'womens': return "Women's Fashion";
      case 'accessories': return 'Accessories';
      default: return 'Products';
    }
  };

  const handleSearch = (e) => {
    e.preventDefault();
    // Search is already handled by filteredProducts
  };

  const handleFilterChange = (filterType, value) => {
    setFilters(prev => {
      if (filterType === 'discount' || filterType === 'minPrice' || filterType === 'maxPrice') {
        return { ...prev, [filterType]: value };
      } else {
        const updatedValues = [...prev[filterType]];
        if (updatedValues.includes(value)) {
          return { ...prev, [filterType]: updatedValues.filter(v => v !== value) };
        } else {
          return { ...prev, [filterType]: [...updatedValues, value] };
        }
      }
    });
  };

  const clearFilters = () => {
    setFilters({
      categories: [],
      brands: [],
      colors: [],
      sizes: [],
      discount: '',
      minPrice: '',
      maxPrice: ''
    });
  };

  const handleAddToCart = (product) => {
    if (!selectedSize || !selectedColor) {
      alert('Please select size and color');
      return;
    }

    addToCart(product, selectedSize, selectedColor);
    setProductModalOpen(false);
    alert('Product added to cart!');
  };

  const handleAddToWishlist = (product) => {
    if (!selectedSize || !selectedColor) {
      alert('Please select size and color');
      return;
    }

    addToWishlist(product, selectedSize, selectedColor);
    alert('Product added to wishlist!');
  };

  const handleShareProduct = (product) => {
    setSelectedProduct(product);
    setShareModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-white">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Assistant:wght@200;300;400;500;600;700;800&display=swap');
        
        * {
          font-family: 'Assistant', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
        }
      `}</style>

      {!user && (
        <HomeHeader
          setCurrentPage={setCurrentPage}
          setShowAuth={setShowAuth}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          isCompanyDropdownOpen={isCompanyDropdownOpen}
          setIsCompanyDropdownOpen={setIsCompanyDropdownOpen}
          companyDropdownRef={companyDropdownRef}
        />
      )}

      {/* Category Header */}
      <section className="py-12 bg-gradient-to-br from-gray-50 to-gray-100">
        <div className="max-w-8xl mx-auto px-4">
          <h1 className="text-4xl font-bold text-gray-800 mb-4">{getPageTitle()}</h1>
          <p className="text-gray-600 text-lg">
            {category === 'all'
              ? 'Explore our complete collection of fashion products'
              : `Discover our latest ${category === 'mens' ? "men's" : category === 'womens' ? "women's" : ''} fashion collection`}
          </p>
        </div>
      </section>

      {/* Products Grid with Filter */}
      <section className="py-12">
        <div className="max-w-8xl mx-auto px-4">
          <div className="flex flex-col md:flex-row gap-6">
            {/* Filter Section */}
            <ProductFilter
              filters={filters}
              handleFilterChange={handleFilterChange}
              clearFilters={clearFilters}
              isFilterOpen={isFilterOpen}
              setIsFilterOpen={setIsFilterOpen}
            />

            {/* Products Section -hover:shadow-xl- , rounded-lg shadow-md*/}
            <div className="flex-1">
              <div className="flex justify-between items-center mb-6">
                <h2 className="text-xl font-bold text-gray-800">
                  {filteredProducts.length} Products Found
                </h2>
                <button
                  onClick={() => setIsFilterOpen(!isFilterOpen)}
                  className="md:hidden flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-md"
                >
                  <Filter size={18} />
                  <span>Filters</span>
                </button>
              </div>

              {filteredProducts.length === 0 ? (
                <div className="text-center py-12">
                  <p className="text-gray-500 text-lg">No products found matching your criteria.</p>
                  <button
                    onClick={clearFilters}
                    className="mt-4 px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors font-semibold"
                  >
                    Clear Filters
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
                  {filteredProducts.map((product) => {
                    const inclusivePrice = calculateGSTInclusivePrice(product.price, product.category);
                    const inclusiveDiscountedPrice = product.discountedPrice
                      ? calculateGSTInclusivePrice(product.discountedPrice, product.category)
                      : null;
                    const credits = calculateCredits(inclusivePrice);

                    return (
                      <div key={product.id} className="bg-white overflow-hidden group transition-shadow">
                        <div className="relative">
                          <img
                            src={product.images[0]}
                            alt={product.name}
                            className="w-full h-64 object-cover"
                          />
                          <button
                            onClick={() => {
                              setSelectedProduct(product);
                              setSelectedSize(product.sizes ? product.sizes.split(',')[0].trim() : '');
                              setSelectedColor(product.colors ? product.colors.split(',')[0].trim() : '');
                              setProductModalOpen(true);
                            }}
                            className="absolute inset-0 flex items-center justify-center transition-all"
                          >
                          </button>
                          {product.discountedPrice && product.price < product.discountedPrice && (
                            <div className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded font-semibold">
                              {Math.round((1 - inclusivePrice / inclusiveDiscountedPrice) * 100)}% OFF
                            </div>
                          )}
                        </div>

                        <div className="p-4">
                          <p className="text-sm text-gray-500 mb-1 font-semibold">{product.brandName}</p>
                          <h4 className="font-semibold mb-2">{product.name}</h4>

                          <div className="flex items-center mb-2">
                            <div className="flex text-yellow-400">
                              {[...Array(5)].map((_, i) => (
                                <Star key={i} size={14} fill={i < Math.floor(product.rating || 4) ? "currentColor" : "none"} />
                              ))}
                            </div>
                            <span className="text-xs text-gray-500 ml-1 font-semibold">({product.reviews || 100})</span>
                          </div>

                          <div className="flex items-center mb-2">
                            <div className="flex items-center center mb-2">
                              <span className="font-bold text-lg">₹{inclusivePrice}</span>
                              <span className="text-xs text-gray-500 ml-1 font-semibold">({credits})</span>
                            </div>
                            {product.discountedPrice && product.price < product.discountedPrice && (
                              <span className="text-sm text-gray-500 line-through ml-1">₹{inclusiveDiscountedPrice}</span>
                            )}
                          </div>
                          <div className="flex space-x-2">
                            <button
                              onClick={() => {
                                setSelectedProduct(product);
                                setSelectedSize(product.sizes ? product.sizes.split(',')[0].trim() : '');
                                setSelectedColor(product.colors ? product.colors.split(',')[0].trim() : '');
                                setProductModalOpen(true);
                              }}
                              className="flex-1 px-3 py-1.5 border border-blue-600 text-blue-600 text-sm rounded hover:bg-blue-50 transition-colors font-semibold"
                            >
                              View Details
                            </button>
                            <button
                              onClick={() => {
                                setSelectedProduct(product);
                                setSelectedSize(product.sizes ? product.sizes.split(',')[0].trim() : '');
                                setSelectedColor(product.colors ? product.colors.split(',')[0].trim() : '');
                                handleAddToWishlist(product);
                              }}
                              className="p-1.5 border border-red-600 text-red-600 rounded hover:bg-red-50 transition-colors"
                            >
                              <Heart size={16} />
                            </button>
                            <button
                              onClick={() => handleShareProduct(product)}
                              className="p-1.5 border border-green-600 text-green-600 rounded hover:bg-green-50 transition-colors"
                            >
                              <Share2 size={16} />
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <HomeFooter />

      {/* Product Details Modal Remove - /60 backdrop-blur-sm transition-opacity*/}
      {productModalOpen && selectedProduct && (
        <div className="fixed inset-0 bg-black/60 backdrop-blur-sm transition-opacity bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            <div className="p-6">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-xl font-bold">{selectedProduct.name}</h3>
                <button onClick={() => setProductModalOpen(false)} className="p-1">
                  <X size={20} />
                </button>
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <div className="relative">
                    <img
                      src={selectedProduct.images[activeProductSlide]}
                      alt={selectedProduct.name}
                      className="w-full h-80 object-cover rounded-lg"
                    />
                    <div className="absolute bottom-4 left-0 right-0 flex justify-center space-x-2">
                      {selectedProduct.images.map((_, index) => (
                        <button
                          key={index}
                          onClick={() => setActiveProductSlide(index)}
                          className={`w-2 h-2 rounded-full ${index === activeProductSlide ? 'bg-blue-600' : 'bg-gray-300'}`}
                        />
                      ))}
                    </div>
                  </div>

                  <div className="flex space-x-2 mt-4">
                    {selectedProduct.images.map((image, index) => (
                      <img
                        key={index}
                        src={image}
                        alt={`${selectedProduct.name} ${index + 1}`}
                        className={`w-20 h-20 object-cover rounded cursor-pointer ${index === activeProductSlide ? 'ring-2 ring-blue-600' : ''}`}
                        onClick={() => setActiveProductSlide(index)}
                      />
                    ))}
                  </div>

                  {selectedProduct.videoLink && (
                    <div className="mt-4">
                      <h4 className="font-bold mb-2">Product Video</h4>
                      <div className="relative">
                        <div className="bg-gray-200 rounded-lg overflow-hidden h-50 flex items-center justify-center">
                          <div className="text-center">
                            <div className="bg-gradient-to-r from-pink-500 to-orange-400 bg-opacity-80 rounded-full p-3 inline-block mb-2">
                              <Instagram size={24} className="text-white" />
                            </div>
                            <p className="text-white font-semibold">View on Instagram</p>
                          </div>
                        </div>
                        <a
                          href={selectedProduct.videoLink}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="absolute inset-0 flex items-center justify-center"
                        >
                        </a>
                      </div>
                    </div>
                  )}
                </div>

                <div>
                  <p className="text-sm text-gray-500 mb-2 font-semibold">{selectedProduct.brandName}</p>
                  <h4 className="text-xl font-bold mb-4">{selectedProduct.name}</h4>

                  <div className="flex items-center mb-4">
                    <div className="flex text-yellow-400">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} size={16} fill={i < Math.floor(selectedProduct.rating || 4) ? "currentColor" : "none"} />
                      ))}
                    </div>
                    <span className="text-sm text-gray-500 ml-2 font-semibold">({selectedProduct.reviews || 100} reviews)</span>
                  </div>

                  <div className="flex items-center mb-2">
                    {(() => {
                      const inclusivePrice = calculateGSTInclusivePrice(selectedProduct.price, selectedProduct.category);
                      const inclusiveDiscountedPrice = selectedProduct.discountedPrice
                        ? calculateGSTInclusivePrice(selectedProduct.discountedPrice, selectedProduct.category)
                        : null;
                      const credits = calculateCredits(inclusivePrice);

                      return (
                        <>
                          <div className="flex items-center mb-4">
                            <span className="text-2xl font-bold">₹{inclusivePrice}</span>
                            <span className="text-sm text-gray-500 ml-2 font-semibold">({credits})</span>
                            <span className="text-sm text-gray-500 ml-2">(Inclusive of all taxes)</span>
                          </div>
                          {selectedProduct.discountedPrice && selectedProduct.price < selectedProduct.discountedPrice && (
                            <span className="text-lg text-gray-500 line-through ml-3">₹{inclusiveDiscountedPrice}</span>
                          )}
                          {selectedProduct.discountedPrice && selectedProduct.price < selectedProduct.discountedPrice && (
                            <span className="ml-3 bg-red-100 text-red-600 text-sm px-2 py-1 rounded font-bold">
                              {Math.round((1 - inclusivePrice / inclusiveDiscountedPrice) * 100)}% OFF
                            </span>
                          )}
                        </>
                      );
                    })()}
                  </div>

                  <div className="mb-4">
                    <p className="text-sm font-bold mb-2">Fit</p>
                    <p className="text-sm text-gray-600 font-semibold">{selectedProduct.fitType}</p>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm font-bold mb-2">Type</p>
                    <p className="text-sm text-gray-600 font-semibold">{selectedProduct.type}</p>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm font-bold mb-2">Available Colors</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.colors && selectedProduct.colors.split(',').map((color, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedColor(color.trim())}
                          className={`px-3 py-1 border rounded text-sm transition-colors font-semibold ${selectedColor === color.trim()
                            ? 'border-blue-600 bg-blue-50 text-blue-600'
                            : 'border-gray-300 hover:bg-gray-100'
                            }`}
                        >
                          {color.trim()}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm font-bold mb-2">Select Size</p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProduct.sizes && selectedProduct.sizes.split(',').map((size, index) => (
                        <button
                          key={index}
                          onClick={() => setSelectedSize(size.trim())}
                          className={`px-3 py-1 border rounded text-sm transition-colors font-semibold ${selectedSize === size.trim()
                            ? 'border-blue-600 bg-blue-50 text-blue-600'
                            : 'border-gray-300 hover:bg-gray-100'
                            }`}
                        >
                          {size.trim()}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="mb-4">
                    <p className="text-sm font-bold mb-2">Offers</p>
                    <p className="text-sm text-green-600 font-semibold">{selectedProduct.offer}</p>
                  </div>

                  <div className="flex space-x-3 mt-3">
                    <button
                      onClick={() => handleAddToWishlist(selectedProduct)}
                      className="flex-1 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors flex items-center justify-center"
                    >
                      <Heart size={18} className="mr-2" />
                      <span className="text-sm font-bold">Wishlist</span>
                    </button>
                    <button
                      onClick={() => handleShareProduct(selectedProduct)}
                      className="flex-1 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors flex items-center justify-center"
                    >
                      <Share2 size={18} className="mr-2" />
                      <span className="text-sm font-bold">Share</span>
                    </button>
                  </div>
                  <div className="flex space-x-3 mt-3">
                    <button
                      onClick={() => handleAddToCart(selectedProduct)}
                      className="flex-1 py-2 border border-gray-300 bg-gray-800 rounded hover:bg-transparent hover:text-slate-900 text-white text-sm font-medium cursor-pointer transition-all duration-300"
                    >
                      <span className="text-sm font-bold">Buy now</span>
                    </button>
                    <button
                      onClick={() => handleAddToCart(selectedProduct)}
                      className="flex-1 py-2 border border-gray-300 rounded hover:bg-gray-50 transition-colors flex items-center justify-center"
                    >
                      <span className="text-sm font-bold">Add to cart</span>
                    </button>
                  </div>

                  {/* Delivery Pincode Section */}
                  <div className="mt-4 p-3 border border-gray-200 rounded-lg">
                    <p className="text-sm font-bold mb-2">Delivery Pincode:</p>
                    <div className="flex items-center">
                      <input
                        type="text"
                        placeholder="Enter"
                        className="w-full px-3 py-2 border border-gray-300 rounded text-sm focus:outline-none focus:border-blue-500"
                        onChange={(e) => setDeliveryPincode(e.target.value)}
                        value={deliveryPincode || ''}
                      />
                      <button
                        className="ml-2 px-3 py-2 bg-blue-600 text-white rounded text-sm hover:bg-blue-700 transition-colors"
                        onClick={() => checkDeliveryAvailability(deliveryPincode)}
                      >
                        Check
                      </button>
                    </div>
                    {deliveryInfo && (
                      <div className="mt-3 text-sm">
                        <p className="text-green-600 font-medium mb-1">
                          <span className="font-bold">Estimation:</span> {deliveryInfo.estimatedDays || '3-5'} business days
                        </p>
                        <p className="text-gray-600 font-medium mb-1">
                          <span className="font-bold">Delivery charge:</span> {deliveryInfo.deliveryCharge || 'FREE'}
                        </p>
                        <p className="text-gray-600 font-medium mb-2">
                          <span className="font-bold">Return and Exchange:</span> Available
                        </p>
                        <div className="bg-blue-50 p-2 rounded mt-2">
                          <p className="text-xs text-blue-800">
                            Return a product and get the amount back as credits! Use them anytime for your next purchase and no expiry, no rush.
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <div className="mt-8 border-t pt-6">
                <div className="grid md:grid-cols-3 gap-6">
                  <div>
                    <h5 className="font-bold mb-3">Product Details</h5>
                    <p className="text-sm text-gray-600 font-medium">{selectedProduct.shortDescription}</p>
                  </div>

                  <div>
                    <h5 className="font-bold mb-3">Material & Care</h5>
                    <p className="text-sm text-gray-600 mb-2 font-medium">Material: {selectedProduct.material}</p>
                    <p className="text-sm text-gray-600 font-medium">Care: {selectedProduct.washMethod}</p>
                  </div>

                  <div>
                    <h5 className="font-bold mb-3">Size & Fit</h5>
                    <p className="text-sm text-gray-600 mb-2 font-medium">Fit: {selectedProduct.fitType}</p>
                    <button className="text-sm text-blue-600 hover:underline font-bold">Size Chart</button>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t pt-6">
                <h5 className="font-bold mb-3">Additional Information</h5>
                <div className="grid md:grid-cols-2 gap-4 text-sm">
                  <div>
                    <span className="font-medium">Category:</span> {selectedProduct.category} / {selectedProduct.subCategory}
                  </div>
                  <div>
                    <span className="font-medium">SKU:</span> {selectedProduct.sku}
                  </div>
                  <div>
                    <span className="font-medium">HSN Code:</span> {selectedProduct.hsnCode}
                  </div>
                  <div>
                    <span className="font-medium">Stock:</span> {selectedProduct.stockQuantity} units
                  </div>
                  <div>
                    <span className="font-medium">Package Dimensions:</span> {selectedProduct.packageDimensions}
                  </div>
                  <div>
                    <span className="font-medium">Weight:</span> {selectedProduct.weight}
                  </div>
                  <div>
                    <span className="font-medium">Delivery Availability:</span> {selectedProduct.deliveryAvailability}
                  </div>
                  <div>
                    <span className="font-medium">COD Option:</span> {selectedProduct.codOption}
                  </div>
                  <div>
                    <span className="font-medium">Country of Origin:</span> {selectedProduct.countryOfOrigin}
                  </div>
                  <div>
                    <span className="font-medium">Credits:</span> <span className="text-gray-600 font-semibold">
                      {(() => {
                        const inclusivePrice = calculateGSTInclusivePrice(selectedProduct.price, selectedProduct.category);
                        return calculateCredits(inclusivePrice);
                      })()} Credits
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-6 border-t pt-6">
                <h5 className="font-bold mb-3">Full Description</h5>
                <p className="text-sm text-gray-600 font-medium">{selectedProduct.fullDescription}</p>
              </div>

              <div className="mt-6 border-t pt-6">
                <h5 className="font-bold mb-3">Key Features</h5>
                <p className="text-sm text-gray-600 font-medium">{selectedProduct.keyFeatures}</p>
              </div>

              <div className="mt-6 border-t pt-6">
                <h5 className="font-bold mb-3">Return Policy</h5>
                <p className="text-sm text-gray-600 font-medium">{selectedProduct.returnPolicy}</p>
              </div>

              <div className="mt-6 border-t pt-6">
                <h5 className="font-bold mb-3">Customer Reviews & Ratings</h5>
                <div className="space-y-4">
                  <div className="border-b pb-4">
                    <div className="flex items-center mb-2">
                      <div className="flex text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={14} fill="currentColor" />
                        ))}
                      </div>
                      <span className="text-sm text-gray-500 ml-2 font-semibold">John Doe</span>
                    </div>
                    <p className="text-sm text-gray-600 font-medium">Great product! Exactly as described and fits perfectly.</p>
                  </div>

                  <div className="border-b pb-4">
                    <div className="flex items-center mb-2">
                      <div className="flex text-yellow-400">
                        {[...Array(4)].map((_, i) => (
                          <Star key={i} size={14} fill="currentColor" />
                        ))}
                        <Star size={14} />
                      </div>
                      <span className="text-sm text-gray-500 ml-2 font-semibold">Jane Smith</span>
                    </div>
                    <p className="text-sm text-gray-600 font-medium">Good quality product. The material is soft and comfortable.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Share Product Modal */}
      <ShareProductModal
        product={selectedProduct}
        isOpen={shareModalOpen}
        onClose={() => setShareModalOpen(false)}
      />
    </div>
  );
};

// About Us Page Component

export default CategoryPage;
