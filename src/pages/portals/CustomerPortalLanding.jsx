import React, { useState, useEffect } from 'react';
import {
  Wallet, TrendingUp, Award, MoreVertical, Shield, Instagram,
  Lock, Package, Tag, Coins, Trophy, Settings, CheckCircle, AlertTriangle,
  MessageSquare, Search, User, ChevronDown, ChevronUp, ChevronRight, Check,
  LogOut, Copy, X, Menu, Plus, Edit, Trash2, Upload, XCircle,
  Star
} from 'lucide-react';
import { authAPI } from '../../services/api';

// ... (imports)

export default function CustomerPortalLanding({ portalUrl }) {
  const [portalData, setPortalData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [view, setView] = useState('landing');
  const [params, setParams] = useState({});

  useEffect(() => {
    const fetchPortalData = async () => {
      try {
        // Assume portalUrl is the userId for now
        const res = await authAPI.getPortalInfo(portalUrl);
        const { portal } = res.data;

        setPortalData({
          ...portal,
          // Ensure field compatibility with existing UI
          user: {
            userId: portal.ownerId,
            name: portal.ownerName,
            // email: Not exposed publicly for safety usually, but legacy had it
            // userType: 'brand_owner' 
          }
        });
      } catch (err) {
        console.error(err);
        setError("Portal not found");
      }
      setLoading(false);
    };

    if (portalUrl) {
      fetchPortalData();
    }
  }, [portalUrl]);

  const switchView = (newView, newParams = {}) => {
    setView(newView);
    setParams(newParams);
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading portal...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md text-center">
          <h1 className="text-3xl font-bold text-gray-800 mb-4">Portal Not Found</h1>
          <p className="text-gray-600 mb-6">{error}</p>
          <button
            onClick={() => window.location.href = '/'}
            className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
          >
            Go to Homepage
          </button>
        </div>
      </div>
    );
  }

  // Render the appropriate view based on the current view state
  switch (view) {
    case 'landing':
      return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
          <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col items-center justify-center min-h-screen">
              <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md text-center mb-8">
                <div className="flex items-center justify-center mb-4">
                  {portalData.logo && (
                    <img src={portalData.logo} alt="Portal Logo" className="h-12 mr-3" />
                  )}
                  <h1 className="text-3xl font-bold text-gray-800">
                    {portalData.brandName || "ENGINEERS"}
                  </h1>
                </div>
                <p className="text-gray-600 mb-6">{portalData.brandMessage || "Welcome to our customer portal"}</p>

                <div className="flex flex-col space-y-4">
                  <button
                    onClick={() => switchView('register')}
                    className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 font-medium transition transform hover:scale-105"
                  >
                    Register
                  </button>
                  <button
                    onClick={() => switchView('login')}
                    className="px-6 py-3 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 font-medium transition transform hover:scale-105"
                  >
                    Login
                  </button>
                </div>
              </div>

              <div className="text-center text-sm text-gray-600">
                <p>Powered by ENGINEERS</p>
              </div>
            </div>
          </div>
        </div>
      );
    case 'login':
      return (
        <PortalLogin
          onSwitchView={switchView}
          parentInfo={{
            parentId: portalData.ownerId,
            parentName: portalData.ownerName
          }}
          successMessage={params.successMessage}
          isPortal={true}
          portalBrandName={portalData.brandName || "ENGINEERS"}
          portalLogo={portalData.logo}
        />
      );
    case 'register':
      return (
        <PortalRegistration
          onSwitchView={switchView}
          parentInfo={{
            parentId: portalData.ownerId,
            parentName: portalData.ownerName
          }}
          isPortal={true}
          portalBrandName={portalData.brandName || "ENGINEERS"}
          portalLogo={portalData.logo}
        />
      );
    case 'customerDashboard':
      return (
        <CustomerDashboard
          user={params}
          onLogout={() => window.location.href = `/portal/${portalUrl}`}
        />
      );
    default:
      return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
          <div className="container mx-auto px-4 py-8">
            <div className="flex flex-col items-center justify-center min-h-screen">
              <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md text-center">
                <h1 className="text-3xl font-bold text-gray-800 mb-4">Page Not Found</h1>
                <button
                  onClick={() => switchView('landing')}
                  className="px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Back to Portal
                </button>
              </div>
            </div>
          </div>
        </div>
      );
  }
}

// Customer Portal Router Component
function CustomerPortalRouter() {
  const [portalUrl, setPortalUrl] = useState("");

  useEffect(() => {
    // Extract portal URL from current path
    const currentPath = window.location.pathname;

    // Check if we're on a portal page
    if (currentPath.startsWith('/portal/')) {
      const url = currentPath.replace('/portal/', '');
      if (url) {
        setPortalUrl(url);
      } else {
        // Redirect to home if no portal URL is provided
        window.location.href = '/';
      }
    }
  }, []);

  // Render the CustomerPortalLanding component with the portal URL
  return <CustomerPortalLanding portalUrl={portalUrl} />;
}

// Portal Registration Component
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
            placeholder="Email Address"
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
