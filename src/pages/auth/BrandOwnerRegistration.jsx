import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Wallet, TrendingUp, Award, MoreVertical, Shield, Instagram,
  Lock, Package, Tag, Coins, Trophy, Settings, CheckCircle, AlertTriangle,
  MessageSquare, Search, User, ChevronDown, ChevronUp, ChevronRight, Check,
  LogOut, Copy, X, Menu, Plus, Edit, Trash2, Upload, XCircle,
  Star
} from 'lucide-react';
import { authAPI } from '../../services/api';

export default function BrandOwnerRegistration({ onTreeUpdate }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    contact: "",
    brandName: "",
    businessRegNo: "",
    gstNo: "",
    businessAddress: "",
    gstCertificate: null,
    registrationCertificate: null
  });
  const [parentInfo, setParentInfo] = useState({ parentId: "", parentName: "", willReplace: false });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  useEffect(() => {
    const fetchParent = async () => {
      try {
        const res = await authAPI.getNextParent();
        setParentInfo(prev => ({
          ...prev,
          parentId: res.data.parentId,
          parentName: res.data.parentName
        }));
      } catch (err) {
        console.error("Failed to fetch placement parent", err);
      }
    };
    fetchParent();
  }, []);

  const updateParentInfo = async (id) => {
    if (!id) {
      setParentInfo({ parentId: "", parentName: "", willReplace: false });
      return;
    }
    // Note: Brand Owner replacement logic (BFS) is not yet on backend.
    // For now, simple check.
    // TODO: Implement "willReplace" logic on backend checkUser if needed.
    try {
      const res = await authAPI.checkUser(id);
      setParentInfo({
        parentId: id,
        parentName: res.data.name,
        willReplace: false,
        replacingCustomerInfo: null
      });
    } catch (err) {
      setParentInfo(prev => ({ ...prev, parentName: "Invalid User ID" }));
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData(prev => ({ ...prev, [name]: files[0] }));
  };

  const navigate = useNavigate();

  const handleRegister = async () => {
    setError("");
    setLoading(true);
    // ... (rest of logic)

    if (!agreeToTerms) {
      setError("Please agree to Terms and Conditions");
      setLoading(false);
      return;
    }

    if (!formData.name.trim() || !formData.email.trim() || !formData.password.trim() ||
      !formData.contact.trim() || !formData.brandName.trim() ||
      !formData.businessRegNo.trim() || !formData.gstNo.trim() ||
      !formData.businessAddress.trim() || !formData.gstCertificate || !formData.registrationCertificate) {
      setError("All fields are mandatory including Business Address and Business Proof Documents");
      setLoading(false);
      return;
    }

    // Simple validation for file upload simulation (since we are not actually uploading files to backend yet, or backend doesn't handle them)
    // Actually our register controller doesn't handle 'avatar' or business docs yet. 
    // We will just send text data for now.

    try {
      const res = await authAPI.register({
        ...formData,
        role: 'brand_owner',
        parentId: parentInfo.parentId,
        // Files are not handled by backend text-only endpoint yet. We ignore them for now or send filenames.
        gstCertificate: formData.gstCertificate ? formData.gstCertificate.name : null,
        registrationCertificate: formData.registrationCertificate ? formData.registrationCertificate.name : null
      });

      const { user, node } = res.data;

      let message = `✅ Brand Owner Registration Successful!\n\nYour User ID: ${user.id}\nYour Name: ${user.name}\nBrand: ${formData.brandName}`;

      if (node && node.parentId) {
        message += `\n\n📍 Placed Under:\nParent ID: ${node.parentId}\nParent Name: ${node.parentName || 'Unknown'}\nPosition: ${node.position || 'A'}\nYour Level: ${node.level}`;
      } else {
        message += `\n\n✅ Registered successfully.`;
      }

      message += `\n\n💡 Brand owners earn DIRECT income only (5% on referrals).`;

      alert(message);

      if (onTreeUpdate) onTreeUpdate();

      setFormData({
        name: "",
        email: "",
        password: "",
        contact: "",
        brandName: "",
        businessRegNo: "",
        gstNo: "",
        businessAddress: "",
        gstCertificate: null,
        registrationCertificate: null
      });
      setAgreeToTerms(false);

      // Redirect to login
      setTimeout(() => navigate('/login'), 1000);

    } catch (err) {
      console.error(err);
      setError(err.response?.data?.msg || "Registration failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 p-4">
      <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">ENGINEERS</h1>
          <p className="text-gray-600 text-sm">Brand Owner Registration</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Parent ID (Auto)</label>
              <input
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 text-gray-500 font-medium cursor-not-allowed"
                type="text"
                value={parentInfo.parentId}
                readOnly
              />
            </div>
            <div>
              <label className="block text-xs font-medium text-gray-700 mb-1">Parent Name</label>
              <input
                className="w-full px-4 py-3 border border-gray-300 rounded-lg bg-gray-100 text-gray-500 font-medium cursor-not-allowed"
                type="text"
                value={parentInfo.parentName}
                readOnly
              />
            </div>
          </div>
          <input
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none transition"
            type="text"
            name="name"
            placeholder="Owner Full Name *"
            value={formData.name}
            onChange={handleInputChange}
            required
          />

          <input
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none transition"
            type="email"
            name="email"
            placeholder="Business Email *"
            value={formData.email}
            onChange={handleInputChange}
            required
          />

          <input
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none transition"
            type="password"
            name="password"
            placeholder="Enter password *"
            value={formData.password}
            onChange={handleInputChange}
            required
          />

          <input
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none transition"
            type="tel"
            name="contact"
            placeholder="Business Contact *"
            value={formData.contact}
            onChange={handleInputChange}
            required
          />

          <input
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none transition"
            type="text"
            name="brandName"
            placeholder="Brand Name *"
            value={formData.brandName}
            onChange={handleInputChange}
            required
          />

          <input
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none transition"
            type="text"
            name="businessRegNo"
            placeholder="Business Registration Number *"
            value={formData.businessRegNo}
            onChange={handleInputChange}
            required
          />

          <input
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none transition"
            type="text"
            name="gstNo"
            placeholder="GST Number *"
            value={formData.gstNo}
            onChange={handleInputChange}
            required
          />

          <textarea
            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 outline-none transition"
            name="businessAddress"
            placeholder="Registered Business Address *"
            value={formData.businessAddress}
            onChange={handleInputChange}
            rows="2"
            required
          />

          <div className="border border-gray-300 rounded-lg p-4 bg-gray-50">
            <div className="text-sm font-medium text-gray-700 mb-3">Upload Business Proof *</div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs text-gray-600 mb-1">GST Certificate</label>
                <div className="relative">
                  <input
                    type="file"
                    id="gstCertificate"
                    name="gstCertificate"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    accept=".pdf,.jpg,.jpeg,.png"
                    required
                  />
                  <div className="px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-700 text-sm flex items-center justify-between">
                    <span>{formData.gstCertificate ? formData.gstCertificate.name : "Choose file..."}</span>
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs text-gray-600 mb-1">Registration Certificate (MSME, UDYAM, or Incorporation)</label>
                <div className="relative">
                  <input
                    type="file"
                    id="registrationCertificate"
                    name="registrationCertificate"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                    accept=".pdf,.jpg,.jpeg,.png"
                    required
                  />
                  <div className="px-4 py-3 border border-gray-300 rounded-lg bg-white text-gray-700 text-sm flex items-center justify-between">
                    <span>{formData.registrationCertificate ? formData.registrationCertificate.name : "Choose file..."}</span>
                    <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="flex items-start space-x-2">
            <input
              type="checkbox"
              id="terms-brand"
              checked={agreeToTerms}
              onChange={(e) => setAgreeToTerms(e.target.checked)}
              className="mt-1 h-4 w-4 text-purple-600 border-gray-300 rounded focus:ring-2 focus:ring-purple-500"
            />
            <label htmlFor="terms-brand" className="text-sm text-gray-700">
              Agree to our <span className="text-purple-600 underline cursor-pointer">Terms and Conditions</span>
            </label>
          </div>

          <button
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 font-medium disabled:opacity-50 transition transform hover:scale-105"
            onClick={handleRegister}
            disabled={loading}
          >
            {loading ? "Registering..." : "Register as Brand Owner"}
          </button>
        </div>

        <p className="text-center text-sm text-gray-600 mt-6">
          Want to register as a customer?{" "}
          <Link
            to="/register"
            className="text-purple-600 hover:underline font-semibold"
          >
            Click here
          </Link>
        </p>
      </div>
    </div>
  );
}
