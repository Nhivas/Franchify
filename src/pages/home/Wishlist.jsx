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
const WishlistPage = ({ setCurrentPage, user }) => {
  const { wishlistItems, removeFromWishlist, moveToCart } = React.useContext(CartContext);
  const [searchQuery, setSearchQuery] = useState('');
  const [isCompanyDropdownOpen, setIsCompanyDropdownOpen] = useState(false);
  const companyDropdownRef = useRef(null);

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
          secondaryTitle="My Wishlist"
        />
      )}

      <div className="max-w-8xl mx-auto px-4 py-8">
        {wishlistItems.length === 0 ? (
          <div className="text-center py-12">
            <Heart size={64} className="mx-auto text-gray-300 mb-4" />
            <h2 className="text-2xl font-bold text-gray-800 mb-2">Your wishlist is empty</h2>
            <p className="text-gray-600 mb-6">Looks like you haven't added anything to your wishlist yet.</p>
            <button
              onClick={() => setCurrentPage('landing')}
              className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors font-semibold"
            >
              Continue Shopping
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {wishlistItems.map((item) => (
              <div key={`${item.id}-${item.selectedSize}-${item.selectedColor}`} className="bg-white border border-gray-200 rounded-lg shadow-sm hover:shadow-md transition-shadow">
                <div className="relative">
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    className="w-full h-64 object-cover rounded-t-lg"
                  />
                  <button
                    onClick={() => removeFromWishlist(item.id, item.selectedSize, item.selectedColor)}
                    className="absolute top-2 right-2 bg-white p-2 rounded-full shadow-md hover:bg-gray-100"
                  >
                    <X size={16} className="text-gray-600" />
                  </button>
                </div>

                <div className="p-4">
                  <h3 className="font-semibold text-lg mb-1">{item.name}</h3>
                  <p className="text-sm text-gray-500 mb-2">{item.brand}</p>

                  <div className="flex flex-wrap gap-2 mb-3">
                    <span className="text-sm bg-gray-100 px-2 py-1 rounded">Size: {item.selectedSize}</span>
                    <span className="text-sm bg-gray-100 px-2 py-1 rounded">Color: {item.selectedColor}</span>
                  </div>

                  <div className="flex items-center mb-3">
                    <span className="font-bold text-lg">₹{item.price}</span>
                    {item.originalPrice > item.price && (
                      <span className="text-sm text-gray-500 line-through ml-2">₹{item.originalPrice}</span>
                    )}
                    {item.originalPrice > item.price && (
                      <span className="ml-2 bg-red-100 text-red-600 text-xs px-2 py-1 rounded font-bold">
                        {Math.round((1 - item.price / item.originalPrice) * 100)}% OFF
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => moveToCart(item.id, item.selectedSize, item.selectedColor)}
                    className="w-full py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition-colors font-semibold"
                  >
                    Move to Cart
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      <HomeFooter />
    </div>
  );
};

// Header Component

export default WishlistPage;
