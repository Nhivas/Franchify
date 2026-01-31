import React, { createContext, useState, useEffect, useContext } from 'react';
import { authAPI } from '../services/api';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        // Check for persisted token on mount
        const storedToken = localStorage.getItem('token');
        const storedUser = localStorage.getItem('user');

        if (storedToken && storedUser) {
            try {
                setUser(JSON.parse(storedUser));
            } catch (e) {
                console.error("Failed to parse stored user", e);
                localStorage.removeItem('token');
                localStorage.removeItem('user');
            }
        }
        setLoading(false);
    }, []);

    const login = async (credentials) => {
        try {
            const res = await authAPI.login(credentials);
            if (res.data && res.data.token) {
                const { token, user } = res.data;

                // Normalize user object if needed
                const userObj = {
                    userId: user.id,
                    name: user.name,
                    email: user.email,
                    role: user.role,
                    // Add other fields as needed by dashboards
                };

                setUser(userObj);
                localStorage.setItem('token', token);
                localStorage.setItem('user', JSON.stringify(userObj));
                return { success: true, user: userObj };
            }
            return { success: false, error: "Invalid response from server" };

        } catch (err) {
            console.error("Login error", err);
            return {
                success: false,
                error: err.response?.data?.msg || 'Login failed'
            };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
    };

    const updateUser = (userData) => {
        setUser(prev => {
            const updated = { ...prev, ...userData };
            localStorage.setItem('user', JSON.stringify(updated));
            return updated;
        });
    };

    const value = {
        user, // Changed from currentUser to match common usage, but we can verify usage
        currentUser: user, // Keep both for compatibility
        login,
        logout,
        updateUser,
        loading
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
};

export default AuthContext;
