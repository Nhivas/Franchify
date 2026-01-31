import React, { useState, useEffect } from 'react';
import {
  Wallet, TrendingUp, Award, MoreVertical, Shield, Instagram,
  Lock, Package, Tag, Coins, Trophy, Settings, CheckCircle, AlertTriangle,
  MessageSquare, Search, User, ChevronDown, ChevronUp, ChevronRight, Check,
  LogOut, Copy, X, Menu, Plus, Edit, Trash2, Upload, XCircle,
  Star
} from 'lucide-react';
import { authAPI } from '../../services/api';
import { CartContext } from '../../context/CartContext';
import Header from '../../components/layout/Header';
import Footer from '../../components/layout/Footer';

// Mock Firebase for auth calls
const mockFirebaseAuth = {};

function PortalSetupStep1({ onContinue, onBack, parentInfo }) {
  return (
    <div className="bg-white p-8 rounded-xl shadow-xl">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Step 1: Portal Sign Up and Sign In</h2>

      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-4">Your Portal Registration Link</h3>
        <div className="flex items-center bg-gray-100 p-4 rounded-lg">
          <input
            type="text"
            value={`${window.location.origin}/portal/${parentInfo.parentId}`}
            readOnly
            className="flex-1 bg-transparent outline-none"
          />
          <button
            onClick={() => {
              navigator.clipboard.writeText(`${window.location.origin}/portal/${parentInfo.parentId}`);
              alert("Link copied to clipboard!");
            }}
            className="ml-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Copy Link
          </button>
        </div>
        <p className="text-sm text-gray-600 mt-2">
          Share this link with others to register as your direct referrals.
        </p>
      </div>

      <div className="mb-8">
        <h3 className="text-lg font-semibold mb-4">Preview of Portal Registration Page</h3>
        <div className="border border-gray-200 rounded-lg p-4 bg-gray-50">
          <div className="grid grid-cols-2 gap-3 mb-4">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Parent ID *</label>
              <input
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 text-gray-700 font-medium"
                type="text"
                value={parentInfo.parentId}
                readOnly
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Parent Name</label>
              <input
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 text-gray-700 font-medium"
                type="text"
                value={parentInfo.parentName}
                readOnly
              />
            </div>
          </div>
          <p className="text-sm text-gray-600 italic">
            The above fields will be pre-filled and non-editable for users registering through your portal.
          </p>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button
          onClick={onBack}
          className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 font-medium transition"
        >
          Back
        </button>
        <button
          onClick={onContinue}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

// Portal Setup Step 2 Component
function PortalSetupStep2({ onContinue, onBack, portalData, setPortalData }) {
  const [brandName, setBrandName] = useState(portalData.brandName || "");
  const [portalUrl, setPortalUrl] = useState(portalData.url || "");
  const [urlError, setUrlError] = useState("");

  useEffect(() => {
    // Generate portal URL based on brand name
    if (brandName && !portalData.url) {
      const generatedUrl = brandName.toLowerCase().replace(/\s+/g, '-');
      setPortalUrl(generatedUrl);
    }
  }, [brandName, portalData.url]);

  const handleContinue = () => {
    if (!brandName.trim()) {
      alert("Please enter a brand name");
      return;
    }

    if (!portalUrl.trim()) {
      alert("Please enter a portal URL");
      return;
    }

    setPortalData({
      ...portalData,
      brandName,
      url: portalUrl
    });

    onContinue();
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-xl">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Step 2: Portal Setup</h2>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Brand Name</label>
          <input
            type="text"
            value={brandName}
            onChange={(e) => setBrandName(e.target.value)}
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
            placeholder="Enter your brand name"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Portal URL</label>
          <div className="flex items-center">
            <span className="px-3 py-3 bg-gray-100 border border-r-0 border-gray-300 rounded-l-lg text-gray-600">
              {window.location.origin}/portal/
            </span>
            <input
              type="text"
              value={portalUrl}
              onChange={(e) => {
                setPortalUrl(e.target.value);
                setUrlError("");
              }}
              className="flex-1 px-4 py-3 border border-gray-300 rounded-r-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
              placeholder="your-portal-url"
            />
          </div>
          {urlError && <p className="text-red-500 text-sm mt-1">{urlError}</p>}
          <p className="text-sm text-gray-600 mt-2">
            This URL will be used to access your personalized portal.
          </p>
        </div>

        <div className="bg-blue-50 p-4 rounded-lg">
          <h3 className="text-lg font-semibold mb-2">Your Portal URL</h3>
          <div className="flex items-center bg-white p-3 rounded-lg">
            <input
              type="text"
              value={`${window.location.origin}/portal/${portalUrl}`}
              readOnly
              className="flex-1 bg-transparent outline-none"
            />
            <button
              onClick={() => {
                navigator.clipboard.writeText(`${window.location.origin}/portal/${portalUrl}`);
                alert("Link copied to clipboard!");
              }}
              className="ml-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
            >
              Copy Link
            </button>
          </div>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button
          onClick={onBack}
          className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 font-medium transition"
        >
          Back
        </button>
        <button
          onClick={handleContinue}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

// Portal Setup Step 3 Component
function PortalSetupStep3({ onContinue, onBack, portalData, setPortalData }) {
  const [logo, setLogo] = useState(portalData.logo || null);
  const [favicon, setFavicon] = useState(portalData.favicon || null);
  const [brandMessage, setBrandMessage] = useState(portalData.brandMessage || "");

  const handleLogoUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 500 * 1024) {
        alert("Logo size must be less than 500 KB");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setLogo(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleFaviconUpload = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFavicon(reader.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleContinue = () => {
    if (!brandMessage.trim()) {
      alert("Please enter a brand message");
      return;
    }

    setPortalData({
      ...portalData,
      logo,
      favicon,
      brandMessage
    });

    onContinue();
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-xl">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Step 3: Logo and Branding Customization</h2>

      <div className="space-y-6">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Logo Upload</label>
          <div className="flex items-center space-x-4">
            <div className="w-24 h-24 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50">
              {logo ? (
                <img src={logo} alt="Logo" className="w-full h-full object-contain rounded-lg" />
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              )}
            </div>
            <div>
              <input
                type="file"
                id="logo-upload"
                accept="image/png, image/jpg, image/jpeg, image/svg+xml"
                onChange={handleLogoUpload}
                className="hidden"
              />
              <label
                htmlFor="logo-upload"
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 cursor-pointer"
              >
                Choose File
              </label>
              <p className="text-xs text-gray-500 mt-1">PNG, JPG, SVG (Max: 500 KB)</p>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Favicon Upload</label>
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center bg-gray-50">
              {favicon ? (
                <img src={favicon} alt="Favicon" className="w-full h-full object-contain rounded-lg" />
              ) : (
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                </svg>
              )}
            </div>
            <div>
              <input
                type="file"
                id="favicon-upload"
                accept="image/svg+xml, image/png, image/x-icon"
                onChange={handleFaviconUpload}
                className="hidden"
              />
              <label
                htmlFor="favicon-upload"
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 cursor-pointer"
              >
                Choose File
              </label>
              <p className="text-xs text-gray-500 mt-1">SVG, PNG, ICO (16×16 pixels)</p>
            </div>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">Brand Message</label>
          <textarea
            value={brandMessage}
            onChange={(e) => setBrandMessage(e.target.value)}
            maxLength="250"
            rows="4"
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
            placeholder="Enter your brand message (max 250 characters)"
          ></textarea>
          <p className="text-xs text-gray-500 mt-1">{brandMessage.length}/250 characters</p>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button
          onClick={onBack}
          className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 font-medium transition"
        >
          Back
        </button>
        <button
          onClick={handleContinue}
          className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition"
        >
          Continue
        </button>
      </div>
    </div>
  );
}

// Portal Setup Step 4 Component
function PortalSetupStep4({ onPublish, onBack, portalData, user }) {
  const handlePublish = () => {
    // Save portal data logic is now handled by parent via onPublish
    // Just trigger the parent callback
    onPublish();
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-xl">
      <h2 className="text-2xl font-bold text-gray-800 mb-6">Step 4: Preview and Publish</h2>

      <div className="border border-gray-200 rounded-lg p-6 bg-gray-50">
        <h3 className="text-lg font-semibold mb-4">Portal Preview</h3>

        <div className="bg-white p-6 rounded-lg shadow-sm">
          <div className="flex items-center mb-4">
            {portalData.logo ? (
              <img src={portalData.logo} alt="Logo" className="h-12 mr-4" />
            ) : (
              <div className="h-12 w-12 bg-gray-200 rounded mr-4 flex items-center justify-center">
                <span className="text-gray-500 text-xs">No Logo</span>
              </div>
            )}
            <div>
              <h4 className="text-xl font-bold">{portalData.brandName}</h4>
              <p className="text-sm text-gray-600">{portalData.url}</p>
            </div>
          </div>

          <div className="mb-4">
            <h5 className="font-semibold mb-2">Brand Message:</h5>
            <p className="text-gray-700">{portalData.brandMessage}</p>
          </div>

          <div className="mb-4">
            <h5 className="font-semibold mb-2">Portal URL:</h5>
            <div className="flex items-center bg-gray-100 p-3 rounded-lg">
              <input
                type="text"
                value={`${window.location.origin}/portal/${portalData.url}`}
                readOnly
                className="flex-1 bg-transparent outline-none"
              />
              <button
                onClick={() => {
                  navigator.clipboard.writeText(`${window.location.origin}/portal/${portalData.url}`);
                  alert("Link copied to clipboard!");
                }}
                className="ml-2 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Copy Link
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <button
          onClick={onBack}
          className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 font-medium transition"
        >
          Back
        </button>
        <button
          onClick={handlePublish}
          className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 font-medium transition"
        >
          Save and Publish
        </button>
      </div>
    </div>
  );
}

// Manage Customer Portal Component
export default function ManageCustomerPortal({ user, onLogout, onSwitchToDashboard }) {
  const [activeTab, setActiveTab] = useState('overview');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isCompanyDropdownOpen, setIsCompanyDropdownOpen] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);
  const [copied, setCopied] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [portalData, setPortalData] = useState(null);
  const [setupStep, setSetupStep] = useState(0);
  const companyDropdownRef = React.useRef(null);

  // Get user data (handled by props)
  // const userData = treeManager.getUserById(user.userId);
  const userData = user;

  // Generate referral link
  const referralLink = `${window.location.origin}/portal/${user.userId}`;

  // Load portal data when component mounts
  React.useEffect(() => {
    const fetchPortal = async () => {
      try {
        const res = await authAPI.getPortalInfo(user.userId);
        if (res.data && res.data.portal) {
          // Map backend response to frontend expectations
          setPortalData({
            brandName: res.data.portal.brandName,
            brandMessage: res.data.portal.brandMessage,
            logo: res.data.portal.logo,
            url: res.data.portal.ownerId, // Mapping ID to url slug for now or we can use custom slug if backend supports it
            // The backend returns ownerId as url for now
            updatedAt: new Date().toISOString(), // Mocked for now
            createdAt: new Date().toISOString()
          });
        }
      } catch (err) {
        console.log("Portal info not found or error", err);
      }
    };
    fetchPortal();
  }, [user.userId]);

  const handleCopyReferralLink = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSetupPortal = () => {
    setSetupStep(1);
  };

  const handleSetupStepContinue = () => {
    setSetupStep(prev => prev + 1);
  };

  const handleSetupStepBack = () => {
    setSetupStep(prev => prev - 1);
  };

  const handlePublishPortal = async () => {
    try {
      await authAPI.updatePortalSettings({
        userId: user.userId,
        brandName: portalData.brandName,
        brandMessage: portalData.brandMessage,
        logo: portalData.logo,
        // url: portalData.url // Backend doesn't support custom slug yet, uses ID.
        // We can support it later.
      });
      alert("Portal successfully customized!");
      setSetupStep(0);
    } catch (err) {
      console.error("Failed to publish portal", err);
      alert("Failed to publish portal settings.");
    }
  };

  const handlePreviewPortal = () => {
    // Open the portal in a new tab for preview
    if (portalData) {
      window.open(`${window.location.origin}/portal/${portalData.url}`, '_blank');
    } else {
      alert("Please set up your portal first");
    }
  };

  const renderSetupStep = () => {
    switch (setupStep) {
      case 1:
        return (
          <PortalSetupStep1
            onContinue={handleSetupStepContinue}
            onBack={() => setSetupStep(0)}
            parentInfo={{
              parentId: user.userId,
              parentName: user.name
            }}
          />
        );
      case 2:
        return (
          <PortalSetupStep2
            onContinue={handleSetupStepContinue}
            onBack={handleSetupStepBack}
            portalData={portalData || {}}
            setPortalData={setPortalData}
          />
        );
      case 3:
        return (
          <PortalSetupStep3
            onContinue={handleSetupStepContinue}
            onBack={handleSetupStepBack}
            portalData={portalData || {}}
            setPortalData={setPortalData}
          />
        );
      case 4:
        return (
          <PortalSetupStep4
            onPublish={handlePublishPortal}
            onBack={handleSetupStepBack}
            portalData={portalData || {}}
            user={user}
          />
        );
      default:
        return null;
    }
  };

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview':
        return (
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold">Manage Customer Portal</h2>
              <button
                onClick={onSwitchToDashboard}
                className="px-4 py-2 bg-gray-600 text-white rounded-md hover:bg-gray-700 flex items-center"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Dashboard
              </button>
            </div>

            {portalData ? (
              <div className="space-y-6">
                <div className="bg-blue-50 p-6 rounded-lg">
                  <h3 className="text-lg font-semibold mb-4">Portal Details</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <span className="text-sm text-gray-500">Brand Name</span>
                      <p className="font-medium">{portalData.brandName}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500">Portal URL</span>
                      <div className="flex items-center">
                        <p className="font-medium mr-2">{window.location.origin}/portal/{portalData.url}</p>
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(`${window.location.origin}/portal/${portalData.url}`);
                            alert("Link copied to clipboard!");
                          }}
                          className="text-blue-600 hover:text-blue-800"
                        >
                          <Copy size={16} />
                        </button>
                      </div>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500">Last Updated</span>
                      <p className="font-medium">{new Date(portalData.updatedAt).toLocaleString()}</p>
                    </div>
                    <div>
                      <span className="text-sm text-gray-500">Created</span>
                      <p className="font-medium">{new Date(portalData.createdAt).toLocaleString()}</p>
                    </div>
                  </div>
                </div>

                <div className="flex flex-col md:flex-row gap-4">
                  <button
                    onClick={() => setSetupStep(1)}
                    className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    Edit Portal
                  </button>
                  <button
                    onClick={handlePreviewPortal}
                    className="px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700"
                  >
                    Preview Portal
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="mb-6">
                  <div className="mx-auto w-24 h-24 bg-gray-200 rounded-full flex items-center justify-center">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-12 w-12 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 12a9 9 0 01-9 9m9-9a9 9 0 00-9-9m9 9H3m9 9a9 9 0 01-9-9m9 9c1.657 0 3-4.03 3-9s-1.343-9-3-9m0 18c-1.657 0-3-4.03-3-9s1.343-9 3-9m-9 9a9 9 0 019-9" />
                    </svg>
                  </div>
                </div>
                <h3 className="text-xl font-semibold mb-2">No Portal Created Yet</h3>
                <p className="text-gray-600 mb-6">Create your personalized portal to start building your brand and expanding your network.</p>
                <button
                  onClick={handleSetupPortal}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium"
                >
                  Set Up Portal
                </button>
              </div>
            )}
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Assistant:wght@200;300;400;500;600;700;800&display=swap');
        
        * {
          font-family: 'Assistant', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue', sans-serif;
        }
      `}</style>

      <CartContext.Provider value={{ cartItems: [], wishlistItems: [] }}>
        <Header
          user={user}
          onLogout={onLogout}
          onProfileClick={() => setShowProfileModal(true)}
          searchQuery={searchQuery}
          setSearchQuery={setSearchQuery}
          isCompanyDropdownOpen={isCompanyDropdownOpen}
          setIsCompanyDropdownOpen={setIsCompanyDropdownOpen}
          companyDropdownRef={companyDropdownRef}
          setCurrentPage={() => { }}
          setShowAuth={() => { }}
          showSecondaryHeader={true}
          secondaryTitle="Manage Customer Portal"
          onMenuClick={() => setIsMenuOpen(!isMenuOpen)}
        />
      </CartContext.Provider>

      {/* Dashboard Header with Menu */}
      <div className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-8xl mx-auto px-4 py-4">
          <div className="flex justify-between items-center">
            <div className="flex items-center space-x-4">
              {/* Menu Button */}
              <button
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="p-2 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-inset focus:ring-blue-500"
              >
                {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>

              <div className="flex items-center space-x-4">
                <div className="text-1xl text-gray-600">
                  Welcome, <span className="font-semibold">{user.name}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Side Menu */}
      {isMenuOpen && (
        <div className="fixed inset-0 z-50 flex">
          <div className="fixed inset-0 bg-black opacity-50" onClick={() => setIsMenuOpen(false)}></div>
          <div className="relative flex flex-col w-64 bg-white h-full shadow-xl">
            <div className="flex items-center justify-between p-4 border-b">
              <div className="text-lg font-semibold">Menu</div>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="p-1 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>
            <div className="flex-1 overflow-y-auto py-2">
              <button
                onClick={() => {
                  setActiveTab('overview');
                  setIsMenuOpen(false);
                }}
                className={`w-full text-left px-4 py-2 text-sm font-medium ${activeTab === 'overview'
                  ? 'bg-blue-100 text-blue-700 border-r-4 border-blue-700'
                  : 'text-gray-700 hover:bg-gray-100'
                  }`}
              >
                Portal Overview
              </button>
              <button
                onClick={() => {
                  onSwitchToDashboard();
                  setIsMenuOpen(false);
                }}
                className="w-full text-left px-4 py-2 text-sm font-medium text-gray-700 hover:bg-gray-100 flex items-center"
              >
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4 mr-2" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Dashboard
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Main Content */}
      <div className="max-w-8xl mx-auto px-4 py-8">
        {setupStep > 0 ? (
          <div className="max-w-8xl mx-auto px-4 py-8">
            {renderSetupStep()}
          </div>
        ) : (
          renderTabContent()
        )}
      </div>

      {/* Profile Modal */}
      {showProfileModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-lg w-full max-w-md p-6">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-lg font-semibold">Profile Information</h3>
              <button
                onClick={() => setShowProfileModal(false)}
                className="p-1 rounded-md text-gray-600 hover:text-gray-900 hover:bg-gray-100"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">User Name</label>
                <p className="text-gray-900">{user.name}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">User ID</label>
                <p className="text-gray-900">{user.userId}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Referral Link</label>
                <div className="flex items-center">
                  <input
                    type="text"
                    value={referralLink}
                    readOnly
                    className="flex-1 px-3 py-2 border border-gray-300 rounded-md bg-gray-100 text-sm"
                  />
                  <button
                    onClick={handleCopyReferralLink}
                    className="ml-2 px-3 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
                  >
                    {copied ? <Check size={16} /> : <Copy size={16} />}
                  </button>
                </div>
              </div>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                onClick={() => setShowProfileModal(false)}
                className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md hover:bg-gray-300"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}

// Team Portal Data Management Class
// Team Portal Setup Step 1 Component
