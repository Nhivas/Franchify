import React, { useState, useEffect } from 'react';
import { CartProvider } from '../context/CartContext';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Header from '../components/layout/Header';
import SecondaryHeader from '../components/layout/SecondaryHeader';
import DashboardSidebar from '../components/layout/DashboardSidebar';

// Page Imports
import LandingPage from './home/LandingPage';
import WishlistPage from './home/Wishlist';
import ShoppingCartPage from './home/ShoppingCart';
import CheckoutPage from './home/Checkout';
import OrderSummaryPage from './home/OrderSummary';
import OrderHistoryPage from './home/OrderHistory';
import OrderTrackingPage from './home/OrderTracking';
import CategoryPage from './home/CategoryPage';

// Static Pages
import AboutUsPage from './static/AboutUs';
import NewsPage from './static/News';
import EntrepreneursPage from './static/Entrepreneurs';
import BrandOwnersPage from './static/BrandOwners';
import FoundersPage from './static/Founders';
import DocumentsPage from './static/Documents';
import BankingsPage from './static/Bankings';
import LegalsPage from './static/Legals';
import ServicesPage from './static/Services';
import ContactUsPage from './static/ContactUs';

const FashionWebApp = () => {
  const [currentPage, setCurrentPage] = useState('landing');
  const [searchQuery, setSearchQuery] = useState('');
  const [isCompanyDropdownOpen, setIsCompanyDropdownOpen] = useState(false);
  const companyDropdownRef = React.useRef(null);
  const navigate = useNavigate();
  const { currentUser, logout } = useAuth();

  const [isMenuOpen, setIsMenuOpen] = useState(false);

  // Redirect to login if user needs to authenticate for a protected page
  useEffect(() => {
    if (currentPage === 'orderHistory' && !currentUser) {
      navigate('/login');
    }
  }, [currentPage, currentUser, navigate]);

  const handleNavigateToSignup = () => {
    navigate('/register');
  };

  const handleLoginRequest = () => {
    navigate('/login');
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleDashboardNavigate = (activeTab) => {
    const role = currentUser?.role === 'brand_owner' ? 'brandowner' : 'customer';
    // Map internal role 'brand_owner' to URL path 'brandowner' if needed, or keep consistent.
    // Assuming routes are /dashboard/customer and /dashboard/brandowner
    const rolePath = currentUser?.role === 'brand_owner' ? 'brandowner' : 'customer';

    navigate(`/dashboard/${rolePath}`, { state: { activeTab } });
    setIsMenuOpen(false);
  };

  const renderPage = () => {
    const commonProps = {
      setCurrentPage,
      searchQuery,
      setSearchQuery,
      user: currentUser,
      onLogout: handleLogout,
      onNavigateToSignup: handleNavigateToSignup,
      setShowAuth: handleLoginRequest,
      isLoggedIn: !!currentUser
    };

    if (currentPage === 'landing') {
      return <LandingPage {...commonProps} />;
    } else if (currentPage === 'cart') {
      return <ShoppingCartPage {...commonProps} />;
    } else if (currentPage === 'checkout') {
      return <CheckoutPage {...commonProps} />;
    } else if (currentPage === 'orderSummary') {
      return <OrderSummaryPage {...commonProps} />;
    } else if (currentPage === 'orderHistory') {
      if (!currentUser) return null;
      return <OrderHistoryPage {...commonProps} />;
    } else if (currentPage === 'orderTracking') {
      return <OrderTrackingPage {...commonProps} />;
    } else if (currentPage === 'wishlist') {
      return <WishlistPage {...commonProps} />;
    } else if (['mens', 'womens', 'accessories', 'all'].includes(currentPage)) {
      return <CategoryPage category={currentPage} {...commonProps} />;
    } else if (currentPage === 'services') {
      return <ServicesPage {...commonProps} />;
    } else if (currentPage === 'contact') {
      return <ContactUsPage {...commonProps} />;
    } else if (currentPage === 'aboutus') {
      return <AboutUsPage {...commonProps} />;
    } else if (currentPage === 'news') {
      return <NewsPage {...commonProps} />;
    } else if (currentPage === 'entrepreneurs') {
      return <EntrepreneursPage {...commonProps} />;
    } else if (currentPage === 'brandowners') {
      return <BrandOwnersPage {...commonProps} />;
    } else if (currentPage === 'founders') {
      return <FoundersPage {...commonProps} />;
    } else if (currentPage === 'documents') {
      return <DocumentsPage {...commonProps} />;
    } else if (currentPage === 'bankings') {
      return <BankingsPage {...commonProps} />;
    } else if (currentPage === 'legals') {
      return <LegalsPage {...commonProps} />;
    }

    return <LandingPage {...commonProps} />;
  };

  return (
    <CartProvider>
      <div className="min-h-screen bg-white">
        {currentUser ? (
          <>
            <Header
              user={currentUser}
              onLogout={handleLogout}
              setCurrentPage={setCurrentPage}
              searchQuery={searchQuery}
              setSearchQuery={setSearchQuery}
              isCompanyDropdownOpen={isCompanyDropdownOpen}
              setIsCompanyDropdownOpen={setIsCompanyDropdownOpen}
              companyDropdownRef={companyDropdownRef}
              showSecondaryHeader={true}
              secondaryTitle="Marketplace"
            />
            <SecondaryHeader
              user={currentUser}
              isMenuOpen={isMenuOpen}
              onMenuClick={() => setIsMenuOpen(!isMenuOpen)}
            />
            <DashboardSidebar
              userRole={currentUser?.role || 'customer'}
              isMenuOpen={isMenuOpen}
              onClose={() => setIsMenuOpen(false)}
              onNavigate={handleDashboardNavigate}
            />
            <div className="pt-4">
              {renderPage()}
            </div>
          </>
        ) : (
          renderPage()
        )}
      </div>
    </CartProvider>
  );
};

export default FashionWebApp;