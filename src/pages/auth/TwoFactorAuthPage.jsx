import React, { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import TwoFactorAuthSetup from './TwoFactorAuthSetup';
import { useAuth } from '../../context/AuthContext';

export default function TwoFactorAuthPage() {
    const navigate = useNavigate();
    const location = useLocation();
    const { login } = useAuth();
    const user = location.state?.user;

    useEffect(() => {
        if (!user) {
            navigate('/login');
        }
    }, [user, navigate]);

    const handleSuccess = () => {
        if (user) {
            login(user);
            navigate('/dashboard');
        }
    };

    const handleSkip = () => {
        if (user) {
            login(user); // Allow skip for now
            navigate('/dashboard');
        }
    };

    const handleBack = () => {
        navigate('/login');
    };

    if (!user) return null;

    return (
        <TwoFactorAuthSetup
            user={user}
            onVerificationSuccess={handleSuccess}
            onSkip={handleSkip}
            onBackToLogin={handleBack}
        />
    );
}
