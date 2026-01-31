import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

const api = axios.create({
    baseURL: API_URL,
    headers: {
        'Content-Type': 'application/json'
    }
});

// Add token to requests if available
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers['x-auth-token'] = token;
        }
        return config;
    },
    (error) => Promise.reject(error)
);

export const authAPI = {
    register: (userData) => api.post('/auth/register', userData),
    login: (credentials) => api.post('/auth/login', credentials),
    getTree: (userId) => axios.get(`${API_URL}/tree/${userId}`),
    getNextParent: () => axios.get(`${API_URL}/tree/next-parent`),
    checkUser: (id) => axios.get(`${API_URL}/auth/check-user/${id}`),

    getWallet: (userId) => api.get(`/wallet/${userId}`),
    getPortalInfo: (userId) => axios.get(`${API_URL}/portal/${userId}`),
    updatePortalSettings: (data) => api.put('/portal/settings', data),
    // Add other auth methods if needed
};

export default api;
