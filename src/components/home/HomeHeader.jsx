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
const HomeHeader = ({
  setCurrentPage,
  setShowAuth,
  searchQuery,
  setSearchQuery,
  isCompanyDropdownOpen,
  setIsCompanyDropdownOpen,
  companyDropdownRef,
  user,
  onLogout,
  onProfileClick,
  showSecondaryHeader = false,
  secondaryTitle = '',
  onMenuClick,
  onNavigateToSignup  // Add this new prop
}) => {
  const { cartItems, wishlistItems } = React.useContext(CartContext);

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      setCurrentPage('all');
    }
  };

  return (
    <>
      <header className="sticky top-0 bg-white z-40 border-b border-gray-200 shadow-sm">
        <div className="max-w-8xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            {/* Left Section - Logo and Navigation */}
            <div className="flex items-center space-x-8">

              {/* Logo */}
              <div className="flex-shrink-0">
                <div className="text-2xl font-bold text-black">ENGINEERS</div>
              </div>

              {/* Navigation Links */}
              <div className="hidden md:flex items-center space-x-6 text-sm font-bold">
                <a
                  href="#all"
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrentPage('all');
                  }}
                  className="text-gray-800 hover:text-black uppercase tracking-wide hover:underline transition-colors"
                >
                  All
                </a>

                <a
                  href="#men"
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrentPage('mens');
                  }}
                  className="text-gray-800 hover:text-black uppercase tracking-wide hover:underline transition-colors"
                >
                  Men
                </a>

                <a
                  href="#women"
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrentPage('womens');
                  }}
                  className="text-gray-800 hover:text-black uppercase tracking-wide hover:underline transition-colors"
                >
                  Women
                </a>

                <a
                  href="#accessories"
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrentPage('accessories');
                  }}
                  className="text-gray-800 hover:text-black uppercase tracking-wide hover:underline transition-colors"
                >
                  Accessories
                </a>

                <a
                  href="#home"
                  onClick={(e) => {
                    e.preventDefault();
                    setCurrentPage('landing');
                  }}
                  className="text-gray-800 hover:text-black uppercase tracking-wide hover:underline transition-colors"
                >
                  Home
                </a>

                {/* Company Dropdown */}
                <div className="relative" ref={companyDropdownRef}>
                  <button
                    onClick={() => setIsCompanyDropdownOpen(!isCompanyDropdownOpen)}
                    className="text-gray-800 hover:text-black uppercase tracking-wide font-bold flex items-center space-x-1 transition-colors"
                  >
                    <span>Company</span>
                    {isCompanyDropdownOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                  </button>
                  {isCompanyDropdownOpen && (
                    <div className="absolute top-full left-0 mt-2 w-48 bg-white shadow-lg rounded-md z-50">
                      <a href="#aboutus"
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentPage('aboutus');
                          setIsCompanyDropdownOpen(false);
                        }}
                        className="block px-4 py-2 hover:bg-gray-100 text-sm font-semibold">
                        About Us
                      </a>
                      <a href="#news"
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentPage('news');
                          setIsCompanyDropdownOpen(false);
                        }}
                        className="block px-4 py-2 hover:bg-gray-100 text-sm font-semibold">
                        News
                      </a>
                      <a href="#entrepreneurs"
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentPage('entrepreneurs');
                          setIsCompanyDropdownOpen(false);
                        }}
                        className="block px-4 py-2 hover:bg-gray-100 text-sm font-semibold">
                        Entrepreneurs
                      </a>
                      <a href="#brand-owners"
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentPage('brandowners');
                          setIsCompanyDropdownOpen(false);
                        }}
                        className="block px-4 py-2 hover:bg-gray-100 text-sm font-semibold">
                        Brand Owners
                      </a>
                      <a href="#founders"
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentPage('founders');
                          setIsCompanyDropdownOpen(false);
                        }}
                        className="block px-4 py-2 hover:bg-gray-100 text-sm font-semibold">
                        Founders
                      </a>
                      <a href="#documents"
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentPage('documents');
                          setIsCompanyDropdownOpen(false);
                        }}
                        className="block px-4 py-2 hover:bg-gray-100 text-sm font-semibold">
                        Documents
                      </a>
                      <a href="#bankings"
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentPage('bankings');
                          setIsCompanyDropdownOpen(false);
                        }}
                        className="block px-4 py-2 hover:bg-gray-100 text-sm font-semibold">
                        Bankings
                      </a>
                      <a href="#legals"
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentPage('legals');
                          setIsCompanyDropdownOpen(false);
                        }}
                        className="block px-4 py-2 hover:bg-gray-100 text-sm font-semibold">
                        Legals
                      </a>
                      <a href="#services"
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentPage('services');
                        }}
                        className="block px-4 py-2 hover:bg-gray-100 text-sm font-semibold">
                        Services
                      </a>
                      <a href="#contact"
                        onClick={(e) => {
                          e.preventDefault();
                          setCurrentPage('contact');
                        }}
                        className="block px-4 py-2 hover:bg-gray-100 text-sm font-semibold">
                        Contact Us
                      </a>
                    </div>
                  )}
                </div>
              </div>
            </div>

            {/* Right Section - Search, Icons, and Auth Button */}
            <div className="flex items-center gap-4">

              {/* Notification Icon */}
              <div className="flex flex-col items-center justify-center gap-0.5 cursor-pointer">
                <div className="relative">
                  <svg xmlns="http://www.w3.org/2000/svg" class="cursor-pointer fill-[#333] inline w-5 h-5"
                    viewBox="0 0 371.263 371.263">
                    <path d="M305.402 234.794v-70.54c0-52.396-33.533-98.085-79.702-115.151.539-2.695.838-5.449.838-8.204C226.539 18.324 208.215 0 185.64 0s-40.899 18.324-40.899 40.899c0 2.695.299 5.389.778 7.964-15.868 5.629-30.539 14.551-43.054 26.647-23.593 22.755-36.587 53.354-36.587 86.169v73.115c0 2.575-2.096 4.731-4.731 4.731-22.096 0-40.959 16.647-42.995 37.845-1.138 11.797 2.755 23.533 10.719 32.276 7.904 8.683 19.222 13.713 31.018 13.713h72.217c2.994 26.887 25.869 47.905 53.534 47.905s50.54-21.018 53.534-47.905h72.217c11.797 0 23.114-5.03 31.018-13.713 7.904-8.743 11.797-20.479 10.719-32.276-2.036-21.198-20.958-37.845-42.995-37.845a4.704 4.704 0 0 1-4.731-4.731zM185.64 23.952c9.341 0 16.946 7.605 16.946 16.946 0 .778-.12 1.497-.24 2.275-4.072-.599-8.204-1.018-12.336-1.138-7.126-.24-14.132.24-21.078 1.198-.12-.778-.24-1.497-.24-2.275.002-9.401 7.607-17.006 16.948-17.006zm0 323.358c-14.431 0-26.527-10.3-29.342-23.952h58.683c-2.813 13.653-14.909 23.952-29.341 23.952zm143.655-67.665c.479 5.15-1.138 10.12-4.551 13.892-3.533 3.773-8.204 5.868-13.353 5.868H59.89c-5.15 0-9.82-2.096-13.294-5.868-3.473-3.772-5.09-8.743-4.611-13.892.838-9.042 9.282-16.168 19.162-16.168 15.809 0 28.683-12.874 28.683-28.683v-73.115c0-26.228 10.419-50.719 29.282-68.923 18.024-17.425 41.498-26.887 66.528-26.887 1.198 0 2.335 0 3.533.06 50.839 1.796 92.277 45.929 92.277 98.325v70.54c0 15.809 12.874 28.683 28.683 28.683 9.88 0 18.264 7.126 19.162 16.168z"
                      data-original="#000000" />
                  </svg>
                  <span className="absolute left-auto -ml-1 top-0 rounded-full bg-red-500 px-1 py-0 text-xs text-white">
                    0
                  </span>
                </div>
                <span className="text-[13px] font-semibold text-slate-900">Notifications</span>
              </div>

              {/* Search Bar */}
              <form onSubmit={handleSearch} className="hidden md:flex items-center border border-gray-300 rounded-md px-4 py-2 gap-2 w-72">
                <Search className="w-4 h-4 text-gray-400" />
                <input
                  type="text"
                  placeholder="Search Products..."
                  className="outline-none text-sm flex-1"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </form>

              {/* Wishlist Icon */}
              <div
                className="flex flex-col items-center justify-center gap-0.5 cursor-pointer"
                onClick={() => setCurrentPage('wishlist')}
              >
                <div className="relative">
                  <svg xmlns="http://www.w3.org/2000/svg" className="cursor-pointer fill-[#333] inline w-5 h-5"
                    viewBox="0 0 64 64">
                    <path
                      d="M45.5 4A18.53 18.53 0 0 0 32 9.86 18.5 18.5 0 0 0 0 22.5C0 40.92 29.71 59 31 59.71a2 2 0 0 0 2.06 0C34.29 59 64 40.92 64 22.5A18.52 18.52 0 0 0 45.5 4ZM32 55.64C26.83 52.34 4 36.92 4 22.5a14.5 14.5 0 0 1 26.36-8.33 2 2 0 0 0 3.27 0A14.5 14.5 0 0 1 60 22.5c0 14.41-22.83 29.83-28 33.14Z"
                      data-original="#000000" />
                  </svg>
                  <span className="absolute left-auto -ml-1 top-0 rounded-full bg-red-500 px-1 py-0 text-xs text-white">
                    {wishlistItems.length}
                  </span>
                </div>
                <span className="text-[13px] font-semibold text-slate-900">Wishlist</span>
              </div>

              {/* Cart Icon */}
              <div
                className="flex flex-col items-center justify-center gap-0.5 cursor-pointer"
                onClick={() => setCurrentPage('cart')}
              >
                <div className="relative">
                  <svg xmlns="http://www.w3.org/2000/svg" width="20px" height="20px" className="cursor-pointer fill-[#333] inline"
                    viewBox="0 0 512 512">
                    <path
                      d="M164.96 300.004h.024c.02 0 .04-.004.059-.004H437a15.003 15.003 0 0 0 14.422-10.879l60-210a15.003 15.003 0 0 0-2.445-13.152A15.006 15.006 0 0 0 497 60H130.367l-10.722-48.254A15.003 15.003 0 0 0 105 0H15C6.715 0 0 6.715 0 15s6.715 15 15 15h77.969c1.898 8.55 51.312 230.918 54.156 243.71C131.184 280.64 120 296.536 120 315c0 24.812 20.188 45 45 45h272c8.285 0 15-6.715 15-15s-6.715-15-15-15H165c-8.27 0-15-6.73-15-15 0-8.258 6.707-14.977 14.96-14.996zM477.114 90l-51.43 180H177.032l-40-180zM150 405c0 24.813 20.188 45 45 45s45-20.188 45-45-20.188-45-45-45-45 20.188-45 45zm45-15c8.27 0 15 6.73 15 15s-6.73 15-15 15-15-6.73-15-15 6.73-15 15-15zm167 15c0 24.813 20.188 45 45 45s45-20.188 45-45-20.188-45-45-45-45 20.188-45 45zm45-15c8.27 0 15 6.73 15 15s-6.73 15-15 15-15-6.73-15-15 6.73-15 15-15zm0 0"
                      data-original="#000000"></path>
                  </svg>
                  <span className="absolute left-auto -ml-1 top-0 rounded-full bg-red-500 px-1 py-0 text-xs text-white">
                    {cartItems.reduce((total, item) => total + item.quantity, 0)}
                  </span>
                </div>
                <span className="text-[13px] font-semibold text-slate-900">Cart</span>
              </div>

              {/* User Icon */}
              {user ? (
                <div className="flex flex-col items-center justify-center gap-0.5 cursor-pointer" onClick={onProfileClick}>
                  <div className="relative">
                    <User className="w-5 h-5 text-gray-700" />
                    <span className="absolute -top-1 -right-1 bg-green-500 w-2 h-2 rounded-full"></span>
                  </div>
                  <span className="text-[13px] font-semibold text-slate-900">Profile</span>
                </div>
              ) : (
                <div className="flex flex-col items-center justify-center gap-0.5 cursor-pointer">
                  <User className="w-5 h-5 text-gray-700" />
                  <span className="text-[13px] font-semibold text-slate-900">Account</span>
                </div>
              )}

              {/* Login/Sign Up Button or Logout */}
              {user ? (
                <button
                  onClick={onLogout}
                  className="px-5 py-2 text-sm font-bold text-gray-800 border border-gray-300 rounded hover:bg-gray-50 transition-colors uppercase tracking-wide"
                >
                  Logout
                </button>
              ) : (
                <button
                  onClick={onNavigateToSignup}  // Use the new navigation function
                  className="px-5 py-2 text-sm font-bold text-gray-800 border border-gray-300 rounded hover:bg-gray-50 transition-colors uppercase tracking-wide"
                >
                  Login / Sign Up
                </button>
              )}
            </div>
          </div>
        </div>
      </header>

      {showSecondaryHeader && (
        <div className="bg-gray-50 border-b border-gray-200 py-3">
          <div className="max-w-8xl mx-auto px-4 flex items-center gap-4">
            {showSecondaryHeader && (
              <button onClick={onMenuClick} className="p-1 hover:bg-gray-200 rounded-full transition-colors">
                <Menu size={24} />
              </button>
            )}
            <h2
              className="text-xl font-bold text-gray-800 cursor-pointer hover:text-gray-600 transition-colors"
              onClick={() => setCurrentPage('landing')}
            >
              {secondaryTitle}
            </h2>
            <div
              className="flex items-center gap-2 ml-auto cursor-pointer hover:bg-gray-200 px-3 py-1 rounded-full transition-colors"
              onClick={() => setCurrentPage('cart')}
            >
              <ShoppingCart size={20} className="text-gray-600" />
              <span className="text-sm font-semibold text-gray-600">
                {cartItems.reduce((total, item) => total + item.quantity, 0)} Items
              </span>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

// Footer Component

export default HomeHeader;
