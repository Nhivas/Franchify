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
const ShoppingCartPage = ({ setCurrentPage, user }) => {
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    moveToWishlist,
    calculateTotal,
    calculateOriginalTotal,
    calculateDiscount,
    calculateGST,
    calculateFinalTotal
  } = React.useContext(CartContext);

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

  // Function to calculate GST-inclusive total for cart
  const calculateGSTInclusiveTotal = () => {
    return cartItems.reduce((total, item) => {
      const inclusivePrice = calculateGSTInclusivePrice(item.price, item.category);
      return total + (inclusivePrice * item.quantity);
    }, 0);
  };

  // Function to calculate GST-inclusive original total
  const calculateGSTInclusiveOriginalTotal = () => {
    return cartItems.reduce((total, item) => {
      const inclusiveOriginalPrice = calculateGSTInclusivePrice(item.originalPrice, item.category);
      return total + (inclusiveOriginalPrice * item.quantity);
    }, 0);
  };

  // Function to calculate GST-inclusive discount
  const calculateGSTInclusiveDiscount = () => {
    return calculateGSTInclusiveOriginalTotal() - calculateGSTInclusiveTotal();
  };

  const [showRemoveModal, setShowRemoveModal] = useState(false);
  const [itemToRemove, setItemToRemove] = useState(null);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCompanyDropdownOpen, setIsCompanyDropdownOpen] = useState(false);
  const companyDropdownRef = useRef(null);

  const handleRemoveClick = (item) => {
    setItemToRemove(item);
    setShowRemoveModal(true);
  };

  const confirmRemove = (moveToWishlistOption) => {
    if (moveToWishlistOption) {
      moveToWishlist(itemToRemove.id, itemToRemove.selectedSize, itemToRemove.selectedColor);
    } else {
      removeFromCart(itemToRemove.id, itemToRemove.selectedSize, itemToRemove.selectedColor);
    }
    setShowRemoveModal(false);
    setItemToRemove(null);
  };

  const handleMenuClick = (option) => {
    setIsMenuOpen(false);
    if (option === 'orderSummary') {
      setCurrentPage('orderSummary');
    } else if (option === 'orderHistory') {
      setCurrentPage('orderHistory');
    } else if (option === 'orderTracking') {
      setCurrentPage('orderTracking');
    }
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
          setShowAuth={() => { }}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          isCompanyDropdownOpen={isCompanyDropdownOpen}
          setIsCompanyDropdownOpen={setIsCompanyDropdownOpen}
          companyDropdownRef={companyDropdownRef}
          showSecondaryHeader={true}
          secondaryTitle="Shopping Cart"
          onMenuClick={() => setIsMenuOpen(!isMenuOpen)}
        />
      )}

      {/* Menu Dropdown add fixed inset-0 bg-black/60 backdrop-blur-sm*/}
      {isMenuOpen && (
        <div className="fixed inset-0 bg-opacity-50 z-50" onClick={() => setIsMenuOpen(false)}>
          <div className="bg-white w-64 h-full shadow-lg" onClick={(e) => e.stopPropagation()}>
            <div className="p-4">
              <div className="flex justify-between items-center mb-6">
                <h3 className="text-lg font-bold">Orders</h3>
                <button onClick={() => setIsMenuOpen(false)} className="p-1">
                  <X size={20} />
                </button>
              </div>
              <div className="space-y-2">
                <button
                  onClick={() => handleMenuClick('orderSummary')}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded font-semibold"
                >
                  Order Summary
                </button>
                <button
                  onClick={() => handleMenuClick('orderHistory')}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded font-semibold"
                >
                  Order History
                </button>
                <button
                  onClick={() => handleMenuClick('orderTracking')}
                  className="w-full text-left px-4 py-2 hover:bg-gray-100 rounded font-semibold"
                >
                  Order Tracking
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      <div className="max-w-8xl mx-auto px-4 py-8">
        {cartItems.length === 0 ? (
          <div className="text-center py-12">
            <ShoppingCart size={64} className="mx-auto text-gray-300 mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Your cart is empty</h2>
            <p className="text-gray-600 mb-6">Looks like you haven't added anything to your cart yet.</p>
            <button
              onClick={() => setCurrentPage('landing')}
              className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors font-semibold"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-3 gap-8">
            {/* Cart Items */}
            <div className="md:col-span-2">
              <h2 className="text-xl font-bold text-gray-800 mb-6">Cart Items ({cartItems.length})</h2>
              <div className="space-y-4">
                {cartItems.map((item) => {
                  const inclusivePrice = calculateGSTInclusivePrice(item.price, item.category);
                  const inclusiveOriginalPrice = calculateGSTInclusivePrice(item.originalPrice, item.category);
                  const discountPercentage = Math.round((1 - inclusivePrice / inclusiveOriginalPrice) * 100);
                  const itemCredits = (inclusivePrice / 10).toFixed(2);

                  return (
                    <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm">
                      <div className="flex flex-col md:flex-row gap-4">
                        <img
                          src={item.images[0]}
                          alt={item.name}
                          className="w-full md:w-24 h-32 object-cover rounded"
                        />
                        <div className="flex-1">
                          <h3 className="font-semibold text-lg">{item.name}</h3>
                          <p className="text-sm text-gray-500">{item.brand}</p>
                          <div className="flex flex-wrap gap-2 mt-1">
                            <span className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium bg-gray-100 text-gray-800">
                              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 7h.01M7 3h5c.512 0 1.024.195 1.414.586l7 7a2 2 0 010 2.828l-7 7a2 2 0 01-2.828 0l-7-7A1.994 1.994 0 013 12V7a4 4 0 014-4z" />
                              </svg>
                              Size: {item.selectedSize}
                            </span>
                            <span className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium bg-gray-100 text-gray-800">
                              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 21a4 4 0 01-4-4V5a2 2 0 012-2h4a2 2 0 012 2v12a4 4 0 01-4 4zm0 0h12a2 2 0 002-2v-4a2 2 0 00-2-2h-2.343M11 7.343l1.657-1.657a2 2 0 012.828 0l2.829 2.829a2 2 0 010 2.828l-8.486 8.485M7 17h.01" />
                              </svg>
                              Color: {item.selectedColor}
                            </span>
                            <span className="inline-flex items-center px-3 py-1 rounded-md text-sm font-medium bg-gray-100 text-gray-800">
                              <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                              </svg>
                              Qty: {item.quantity}
                            </span>
                          </div>

                          <div className="flex items-center justify-between">
                            <div className="flex items-center">
                              <span className="font-bold text-lg">₹{inclusivePrice}</span>
                              {item.originalPrice > item.price && (
                                <span className="text-sm text-gray-500 line-through ml-2">₹{inclusiveOriginalPrice}</span>
                              )}
                              {item.originalPrice > item.price && (
                                <span className="ml-2 bg-red-100 text-red-600 text-xs px-2 py-1 rounded font-bold">
                                  {discountPercentage}% OFF
                                </span>
                              )}
                              <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-gradient-to-r from-amber-400 via-yellow-500 to-amber-600 text-white ml-1 shadow-lg">
                                {itemCredits * item.quantity} Credits
                              </span>
                            </div>

                            <div className="flex items-center border border-gray-300 rounded">
                              <button
                                onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity - 1)}
                                className="px-3 py-4 hover:bg-red-100 transition-colors duration-200 flex items-center justify-center disabled:opacity-40"
                              >
                                <Minus size={16} />
                              </button>
                              <span className="px-4 py-2 min-w-[10px] text-center font-medium">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => updateQuantity(item.id, item.selectedSize, item.selectedColor, item.quantity + 1)}
                                className="px-3 py-4 hover:bg-green-100 transition-colors duration-200 flex items-center justify-center disabled:opacity-40"
                              >
                                <PlusIcon size={16} />
                              </button>
                            </div>
                          </div>

                          <div className="flex gap-2">
                            <button
                              onClick={() => handleRemoveClick(item)}
                              className="px-3 py-1 border border-red-300 text-red-600 text-sm rounded hover:bg-red-50 transition-colors font-semibold"
                            >
                              Remove
                            </button>
                            <button
                              onClick={() => moveToWishlist(item.id, item.selectedSize, item.selectedColor)}
                              className="px-3 py-1 border border-blue-300 text-blue-600 text-sm rounded hover:bg-blue-50 transition-colors font-semibold"
                            >
                              Move to Wishlist
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Order Summary */}
              <div className="mt-8 bg-gray-50 rounded-lg p-6">
                <h3 className="text-lg font-bold text-gray-800 mb-4">Order Summary</h3>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total MRP (Inclusive of all taxes)</span>
                    <div className="flex items-center">
                      <span className="font-semibold">₹{calculateGSTInclusiveTotal()}</span>

                    </div>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Discount</span>
                    <div className="flex items-center">
                      <span className="font-semibold text-green-600">-₹{calculateGSTInclusiveDiscount()}</span>

                    </div>
                  </div>
                  <div className="flex justify-between text-lg font-bold pt-2 border-t">
                    <span>Total</span>
                    <div className="flex items-center">
                      <span>₹{calculateGSTInclusiveTotal()}</span>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => setCurrentPage('checkout')}
                  className="w-full py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-semibold"
                >
                  Proceed to Checkout
                </button>
              </div>
            </div>

            {/* Right Sidebar - Could be empty or have recommendations */}
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-4">You may also like</h3>

              <div className="space-y-4">
                {productsData.slice(0, 3).map((product) => {
                  const inclusivePrice = calculateGSTInclusivePrice(product.price, product.category);

                  return (
                    <div key={product.id} className="bg-white border border-gray-200 rounded-lg p-3 shadow-sm">
                      <div className="flex gap-3">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-16 h-20 object-cover rounded"
                        />
                        <div className="flex-1">
                          <h4 className="font-medium text-sm mb-1">{product.name}</h4>
                          <div className="flex items-center justify-between">
                            <div>
                              <span className="font-bold">₹{inclusivePrice}</span>
                              <span className="text-xs text-gray-500 ml-1">(Incl. taxes)</span>
                            </div>
                            <button className="text-blue-600 text-sm hover:underline font-semibold">
                              Add to Cart
                            </button>
                          </div>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* Remove Confirmation Modal */}
      {showRemoveModal && itemToRemove && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg w-full max-w-md p-6">
            <h3 className="text-lg font-bold mb-4">Remove Item</h3>
            <p className="text-gray-600 mb-6">
              Are you sure you want to remove "{itemToRemove.name}" from your cart?
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => confirmRemove(false)}
                className="flex-1 py-2 border border-red-300 text-red-600 rounded hover:bg-red-50 transition-colors font-semibold"
              >
                Remove
              </button>
              <button
                onClick={() => confirmRemove(true)}
                className="flex-1 py-2 border border-blue-300 text-blue-600 rounded hover:bg-blue-50 transition-colors font-semibold"
              >
                Move to Wishlist
              </button>
              <button
                onClick={() => setShowRemoveModal(false)}
                className="flex-1 py-2 border border-gray-300 text-gray-600 rounded hover:bg-gray-50 transition-colors font-semibold"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <HomeFooter />
    </div>
  );
};

// Checkout Page Component

export default ShoppingCartPage;
