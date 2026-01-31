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

export default function CustomerRegistration({ onTreeUpdate }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    contact: "",
    dateOfBirth: ""
  });
  const [parentInfo, setParentInfo] = useState({ parentId: "", parentName: "" });
  const [isManualParent, setIsManualParent] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [agreeToTerms, setAgreeToTerms] = useState(false);

  useEffect(() => {
    // Optionally fetch default parent or leave empty
  }, []);

  const updateParentInfo = async (id) => {
    if (!id) {
      setParentInfo({ parentId: "", parentName: "" });
      return;
    }
    try {
      const res = await authAPI.checkUser(id);
      setParentInfo({ parentId: id, parentName: res.data.name });
    } catch (err) {
      setParentInfo({ parentId: id, parentName: "Invalid User ID" });
    }
  };

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleParentIdChange = (e) => {
    const newParentId = e.target.value.trim().toUpperCase();
    setIsManualParent(true);
    setParentInfo(prev => ({ ...prev, parentId: newParentId }));

    if (newParentId === "") {
      setParentInfo({ parentId: "", parentName: "" });
      return;
    }

    // Debounce checking user could be better, but for now direct call
    updateParentInfo(newParentId);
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
        ...formData,
        parentId: parentInfo.parentId,
        role: 'customer'
      });

      const { user, node } = res.data;

      let message = `Customer Registration Successful!\n\nYour User ID: ${user.id}\nYour Name: ${user.name}\n\n`;

      if (node && node.parentId) {
        message += `✅ Placed in Tree Under:\nParent ID: ${node.parentId}\nParent Name: ${node.parentName || 'Unknown'}\nPosition: ${node.position || 'A'}\nYour Level: ${node.level}`;
      } else {
        message += `✅ Registered successfully.`;
      }

      alert(message);

      if (onTreeUpdate) onTreeUpdate();

      setFormData({
        name: "",
        email: "",
        password: "",
        contact: "",
        dateOfBirth: ""
      });
      setAgreeToTerms(false);
      setParentInfo({ parentId: "", parentName: "" });

      // Redirect to login after slight delay for user to read alert
      setTimeout(() => navigate('/login'), 1000);

    } catch (err) {
      console.error(err);
      setError(err.response?.data?.msg || "Registration failed");
    } finally {
      setLoading(false);
    }
  };


  const navigate = useNavigate();

  useEffect(() => {
    const fetchParent = async () => {
      try {
        const res = await authAPI.getNextParent();
        setParentInfo({
          parentId: res.data.parentId,
          parentName: res.data.parentName
        });
      } catch (err) {
        console.error("Failed to fetch placement parent", err);
      }
    };
    fetchParent();
  }, []);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 p-4">
      <div className="bg-white p-8 rounded-xl shadow-xl w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">ENGINEERS</h1>
          <p className="text-gray-600 text-sm">Customer Registration</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg text-red-600 text-sm">
            {error}
          </div>
        )}

        <div className="space-y-4">
          {/* Read-Only Auto-Assigned Parent Info */}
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
            {loading ? "Registering..." : "Register as Customer"}
          </button>
        </div>

        <p className="text-center text-sm text-gray-600 mt-6">
          Want to register as a brand owner?{" "}
          <Link
            to="/register/brand"
            className="text-purple-600 hover:underline font-semibold"
          >
            Click here
          </Link>
        </p>

        <p className="text-center text-sm text-gray-600 mt-2">
          Already have an account?{" "}
          <Link
            to="/login"
            className="text-blue-600 hover:underline font-semibold"
          >
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}
