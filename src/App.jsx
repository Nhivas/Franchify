import React from 'react';
import { BrowserRouter, Routes, Route, Navigate, useNavigate, useParams } from "react-router-dom";
import { AuthProvider, useAuth } from "./context/AuthContext";
import ProtectedRoute from "./components/auth/ProtectedRoute";
import DashboardDispatch from "./components/dashboard/DashboardDispatch";
import Login from "./pages/auth/Login";
import CustomerRegistration from "./pages/auth/CustomerRegistration";
import BrandOwnerRegistration from "./pages/auth/BrandOwnerRegistration";
import TwoFactorAuthPage from "./pages/auth/TwoFactorAuthPage";
import ForgotPassword from "./pages/auth/ForgotPassword";
import FashionWebApp from "./pages/Home";
import PortalView from "./pages/portals/PortalView";
import InventoryDashboard from "./pages/InventoryDashboard";
import AdminDashboard from "./pages/AdminDashboard";
import TreeVisualization from "./components/dashboard/TreeVisualization";
import ManageCustomerPortal from "./pages/portals/ManageCustomerPortal";
import ManageTeamPortal from "./pages/portals/ManageTeamPortal";

// Wrapper for Manage Portal to inject auth props
const ManagePortalWrapper = () => {
  const { currentUser, logout } = useAuth();
  const navigate = useNavigate();

  if (!currentUser) return <Navigate to="/login" />;

  if (currentUser.userType === 'brand_owner') {
    return (
      <ManageTeamPortal
        user={currentUser}
        onLogout={logout}
        onSwitchToDashboard={() => navigate('/dashboard')}
      />
    );
  }

  return (
    <ManageCustomerPortal
      user={currentUser}
      onLogout={logout}
      onSwitchToDashboard={() => navigate('/dashboard')}
    />
  );
};

// Wrapper for PortalView to extract params
function PortalViewWrapper() {
  const { portalUrl } = useParams();
  const navigate = useNavigate();
  // PortalView expects portalId prop and onSwitchView

  return (
    <PortalView
      portalId={portalUrl}
      onSwitchView={(view) => {
        if (view === 'login') navigate('/login');
        if (view === 'register') navigate('/register');
      }}
    />
  );
}

export default function App() {
  return (
    <AuthProvider>
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<FashionWebApp />} />
          <Route path="/home" element={<FashionWebApp />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<CustomerRegistration />} />
          <Route path="/register/brand" element={<BrandOwnerRegistration />} />
          <Route path="/forgot-password" element={<ForgotPassword onBackToLogin={() => window.location.href = '/login'} />} />
          <Route path="/2fa" element={<TwoFactorAuthPage />} />
          <Route path="/tree" element={<TreeVisualization />} />

          {/* Portal View (Public) */}
          <Route path="/portal/:portalUrl" element={<PortalViewWrapper />} />

          {/* Protected Routes */}
          <Route
            path="/dashboard"
            element={
              <ProtectedRoute>
                <DashboardDispatch />
              </ProtectedRoute>
            }
          />

          <Route
            path="/dashboard/portal"
            element={
              <ProtectedRoute>
                <ManagePortalWrapper />
              </ProtectedRoute>
            }
          />

          <Route path="/inventory" element={<InventoryDashboard />} />
          <Route path="/dashboard/inventory" element={<InventoryDashboard />} />

          <Route path="/admin" element={<AdminDashboard />} />
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
        </Routes>
      </BrowserRouter>
    </AuthProvider>
  );
}