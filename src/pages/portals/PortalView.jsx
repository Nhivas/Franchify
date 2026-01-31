import React, { useState, useEffect } from 'react';
import {
  Wallet, TrendingUp, Award, MoreVertical, Shield, Instagram,
  Lock, Package, Tag, Coins, Trophy, Settings, CheckCircle, AlertTriangle,
  MessageSquare, Search, User, ChevronDown, ChevronUp, ChevronRight, Check,
  LogOut, Copy, X, Menu, Plus, Edit, Trash2, Upload, XCircle,
  Star
} from 'lucide-react';
import { authAPI } from '../../services/api';



import CustomerDashboard from '../dashboards/CustomerDashboard';
function PortalRegistration({ onSwitchView, parentInfo, isPortal = false, portalBrandName = "", portalLogo = null }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    contact: "",
    dateOfBirth: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleRegister = async () => {
    setError("");
    setLoading(true);

    if (!agreeToTerms) {
      setError("Please agree to Terms and Conditions");
      setLoading(false);
      return;
    }

    if (!formData.name.trim() || !formData.email.trim() || !formData.password.trim() || !formData.contact.trim()) {
      setError("Please fill in all required fields");
      setLoading(false);
      return;
    }

    try {
      const res = await authAPI.register({
        name: formData.name,
        email: formData.email,
        password: formData.password,
        mobile: formData.contact,
        parentId: parentInfo.parentId,
        role: 'customer'
      });

      if (res.data) {
        alert("Registration successful! Please login.");

        // Redirect to login
        onSwitchView('login', {
          successMessage: "Registration successful! Please login with your credentials.",
          parentInfo: parentInfo
        });
      }
    } catch (err) {
      console.error(err);
      setError(err.response?.data?.msg || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`${!isPortal ? 'flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4' : ''}`}>
      <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            {isPortal && portalLogo && (
              <img src={portalLogo} alt="Portal Logo" className="h-12 mr-3" />
            )}
            <h1 className="text-3xl font-bold text-gray-800">
              {isPortal ? portalBrandName : "ENGINEERS"}
            </h1>
          </div>
          <p className="text-gray-600 text-sm">
            {isPortal ? "Customer Portal Registration" : "Portal Registration"}
          </p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Parent ID *</label>
              <input
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 text-gray-700 font-medium"
                type="text"
                placeholder="Parent ID"
                value={parentInfo.parentId}
                readOnly
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Parent Name</label>
              <input
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 text-gray-700 font-medium"
                type="text"
                placeholder="Parent Name"
                value={parentInfo.parentName}
                readOnly
              />
            </div>
          </div>

          {isPortal && (
            <div className="p-3 bg-blue-50 border border-blue-300 rounded-lg text-sm">
              <div className="font-semibold text-blue-800">
                🌐 Portal Registration
              </div>
              <div className="text-xs mt-1 text-blue-700">
                You're registering through {parentInfo.parentName}'s portal. You'll be placed as their direct child.
              </div>
            </div>
          )}

          <input
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
            type="text"
            name="name"
            placeholder="Enter Your Full Name *"
            value={formData.name}
            onChange={handleInputChange}
            required
          />

          <input
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
            type="email"
            name="email"
            placeholder="Enter valid email *"
            value={formData.email}
            onChange={handleInputChange}
            required
          />

          <input
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
            type="password"
            name="password"
            placeholder="Enter password *"
            value={formData.password}
            onChange={handleInputChange}
            required
          />

          <input
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
            type="tel"
            name="contact"
            placeholder="Enter valid contact *"
            value={formData.contact}
            onChange={handleInputChange}
            required
          />

          <input
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none text-gray-600"
            type="date"
            name="dateOfBirth"
            placeholder="Date of Birth"
            value={formData.dateOfBirth}
            onChange={handleInputChange}
          />

          <div className="flex items-start space-x-2">
            <input
              type="checkbox"
              id="terms"
              checked={agreeToTerms}
              onChange={(e) => setAgreeToTerms(e.target.checked)}
              className="mt-1 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-2 focus:ring-blue-500"
            />
            <label htmlFor="terms" className="text-sm text-gray-700">
              Agree to our <span className="text-blue-600 underline cursor-pointer">Terms and Conditions</span>
            </label>
          </div>

          <button
            className="w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 font-medium disabled:opacity-50 transition transform hover:scale-105"
            onClick={handleRegister}
            disabled={loading}
          >
            {loading ? "Registering..." : "Register"}
          </button>
        </div>

        <p className="text-center text-sm text-gray-600 mt-6">
          Already have an account?{" "}
          <button
            onClick={() => onSwitchView('login', { parentInfo: parentInfo })}
            className="text-blue-600 hover:underline font-semibold"
          >
            Login here
          </button>
        </p>
      </div>
    </div>
  );
}

// Portal Login Component
function PortalLogin({ onSwitchView, parentInfo, successMessage, isPortal = false, portalBrandName = "", portalLogo = null }) {
  const [credentials, setCredentials] = useState({
    username: "",
    password: ""
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setCredentials(prev => ({ ...prev, [name]: value }));
  };

  const handleLogin = async () => {
    setError("");
    setLoading(true);

    try {
      const res = await authAPI.login({
        email: credentials.username,
        password: credentials.password
      });

      const { user, token } = res.data;
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));

      onSwitchView('customerDashboard', {
        userId: user.id,
        name: user.name,
        email: user.email,
        userType: user.role
      });

    } catch (err) {
      console.error(err);
      setError(err.response?.data?.msg || "Login failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={`${!isPortal ? 'flex items-center justify-center min-h-screen bg-gradient-to-br from-gray-50 to-gray-200 p-4' : ''}`}>
      <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md">
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            {isPortal && portalLogo && (
              <img src={portalLogo} alt="Portal Logo" className="h-12 mr-3" />
            )}
            <h1 className="text-3xl font-bold text-gray-800">
              {isPortal ? portalBrandName : "ENGINEERS"}
            </h1>
          </div>
          <p className="text-gray-600 text-sm">Portal Login</p>
        </div>

        <h2 className="text-xl font-semibold mb-6 text-center text-gray-800">Login</h2>

        {successMessage && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg text-green-600 text-sm">
            {successMessage}
          </div>
        )}

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
            {error}
          </div>
        )}

        <div className="space-y-6">
          <input
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
            type="text"
            name="username"
            placeholder="User ID"
            value={credentials.username}
            onChange={handleInputChange}
          />

          <input
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none transition"
            type="password"
            name="password"
            placeholder="Password"
            value={credentials.password}
            onChange={handleInputChange}
          />

          <button
            className="w-full bg-gradient-to-r from-gray-700 to-gray-900 text-white py-3 rounded-lg hover:from-gray-800 hover:to-black font-medium disabled:opacity-50 transition transform hover:scale-105"
            onClick={handleLogin}
            disabled={loading}
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>
        </div>

        <div className="flex justify-end mt-4">
          <button
            onClick={() => alert("Password reset functionality would be implemented here")}
            className="text-sm text-gray-600 hover:text-blue-600 transition"
          >
            Forgot Password?
          </button>
        </div>

        <p className="text-center text-sm text-gray-600 mt-6">
          Are you not a member yet?{" "}
          <button
            onClick={() => onSwitchView('register', { parentInfo: parentInfo })}
            className="text-blue-600 hover:underline font-semibold"
          >
            Register here
          </button>
        </p>
      </div>
    </div>
  );
}

// Portal View Component (for users accessing a customer's portal)
export default function PortalView({ portalId, onSwitchView }) {
  const [portal, setPortal] = useState(null);
  const [loading, setLoading] = useState(true);
  const [view, setView] = useState('landing'); // 'landing', 'login', 'registration'

  useEffect(() => {
    const fetchPortal = async () => {
      try {
        const res = await authAPI.getPortalInfo(portalId);
        if (res.data && res.data.portal) {
          setPortal({
            ...res.data.portal,
            ownerId: res.data.portal.ownerId, // Mapping for internal usage
            url: portalId
          });
        }
      } catch (err) {
        console.error("Portal not found", err);
      } finally {
        setLoading(false);
      }
    };

    if (portalId) {
      fetchPortal();
    }
  }, [portalId]);

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-blue-500 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading portal...</p>
        </div>
      </div>
    );
  }

  if (!portal) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-100">
        <div className="text-center p-8 bg-white rounded-lg shadow-md max-w-md">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">Portal Not Found</h1>
          <p className="text-gray-600 mb-6">The portal you're looking for doesn't exist or has been removed.</p>
          <button
            onClick={() => onSwitchView('login')}
            className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
          >
            Go to Login
          </button>
        </div>
      </div>
    );
  }

  // Portal owner info is now in portal object from API
  const portalOwner = {
    id: portal.ownerId,
    name: portal.ownerName
  };

  if (view === 'landing') {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm">
          <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center">
              {portal.logo ? (
                <img src={portal.logo} alt="Logo" className="h-10 mr-4" />
              ) : (
                <div className="h-10 w-10 bg-gray-200 rounded mr-4 flex items-center justify-center">
                  <span className="text-gray-500 text-xs">No Logo</span>
                </div>
              )}
              <h1 className="text-xl font-bold">{portal.brandName}</h1>
            </div>
            <div className="flex space-x-4">
              <button
                onClick={() => setView('login')}
                className="px-4 py-2 text-blue-600 border border-blue-600 rounded-md hover:bg-blue-50"
              >
                Login
              </button>
              <button
                onClick={() => setView('registration')}
                className="px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700"
              >
                Register
              </button>
            </div>
          </div>
        </header>

        <main className="max-w-6xl mx-auto px-4 py-12">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Welcome to {portal.brandName}</h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">{portal.brandMessage}</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-blue-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-center mb-2">Quality Products</h3>
              <p className="text-gray-600 text-center">Access our wide range of high-quality products designed to meet your needs.</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-center mb-2">Great Earnings</h3>
              <p className="text-gray-600 text-center">Join our network and start earning through our referral program.</p>
            </div>

            <div className="bg-white p-6 rounded-lg shadow-md">
              <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mb-4 mx-auto">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-purple-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z" />
                </svg>
              </div>
              <h3 className="text-lg font-semibold text-center mb-2">Community</h3>
              <p className="text-gray-600 text-center">Become part of a growing community of entrepreneurs and customers.</p>
            </div>
          </div>
        </main>

        <footer className="bg-gray-800 text-white py-8 mt-12">
          <div className="max-w-6xl mx-auto px-4 text-center">
            <p>&copy; {new Date().getFullYear()} {portal.brandName}. All rights reserved.</p>
          </div>
        </footer>
      </div>
    );
  }

  if (view === 'login') {
    return (
      <PortalLogin
        onSwitchView={onSwitchView}
        parentInfo={{
          parentId: portalOwner.id,
          parentName: portalOwner.name
        }}
      />
    );
  }

  if (view === 'registration') {
    return (
      <PortalRegistration
        onSwitchView={onSwitchView}
        parentInfo={{
          parentId: portalOwner.id,
          parentName: portalOwner.name
        }}
      />
    );
  }
}

// Portal Setup Step 1 Component
