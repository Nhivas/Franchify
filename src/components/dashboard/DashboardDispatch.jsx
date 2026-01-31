import React from 'react';
import { useAuth } from '../../context/AuthContext';
import CustomerDashboard from '../../pages/dashboards/CustomerDashboard';
import BrandOwnerDashboard from '../../pages/dashboards/BrandOwnerDashboard';
import AdminDashboard from '../../pages/AdminDashboard'; // Assuming AdminDashboard exists as per App.jsx

export default function DashboardDispatch() {
    const { currentUser, logout } = useAuth(); // useAuth ensures access to context

    if (!currentUser) {
        return <div>Loading user data...</div>;
    }

    // Determine which dashboard to render based on user type
    switch (currentUser.userType) {
        case 'brand_owner':
            return <BrandOwnerDashboard user={currentUser} onLogout={logout} />;
        case 'admin':
        case 'founder': // Treating founder as admin or customer dashboard for now (based on legacy logic)
            // Legacy Signup.jsx treated founder -> CustomerDashboard
            return <CustomerDashboard user={currentUser} onLogout={logout} />;
        case 'customer':
        default:
            return <CustomerDashboard user={currentUser} onLogout={logout} />;
    }
}
