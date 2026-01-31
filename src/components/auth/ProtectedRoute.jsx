import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const ProtectedRoute = ({ children, allowedRoles = [] }) => {
    const { currentUser, loading } = useAuth();
    const location = useLocation();

    if (loading) {
        // You might want to render a loading spinner here
        return <div className="min-h-screen flex items-center justify-center">Loading...</div>;
    }

    if (!currentUser) {
        // Redirect to login page, but save the intended location
        return <Navigate to="/login" state={{ from: location }} replace />;
    }

    // Optional: Check for roles if allowedRoles is provided
    if (allowedRoles.length > 0 && !allowedRoles.includes(currentUser.userType)) {
        // Redirect to a unauthorized page or dashboard
        return <Navigate to="/dashboard" replace />;
    }

    return children;
};

export default ProtectedRoute;
