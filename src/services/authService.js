import api from './api';

const authService = {
    // Login user
    login: async (email, password) => {
        try {
            const response = await api.post('/api/auth/login', {
                email,
                password
            });

            // Store token and user info in localStorage
            if (response.data.token) {
                localStorage.setItem('authToken', response.data.token);
                localStorage.setItem('user', JSON.stringify(response.data.user));
            }

            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Google OAuth login
    googleLogin: async (tokenId) => {
        try {
            const response = await api.post('/api/auth/google', {
                token: tokenId
            });

            // Store token and user info in localStorage (same as regular login)
            if (response.data.token) {
                localStorage.setItem('authToken', response.data.token);
                localStorage.setItem('user', JSON.stringify(response.data.user));
            }

            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Register new user
    register: async (firstName, lastName, email, password) => {
        try {
            const response = await api.post('/api/auth/register', {
                firstName,
                lastName,
                email,
                password,
                role: 'USER' // Default role
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Update user profile
    updateUser: async (userData, token) => {
        try {
            const response = await api.put('/api/user/update', userData, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Change password
    changePassword: async (oldPassword, newPassword, token) => {
        try {
            const response = await api.put('/api/user/change-password', {
                oldPassword,
                newPassword
            }, {
                headers: {
                    'Authorization': `Bearer ${token}`
                }
            });
            return response.data;
        } catch (error) {
            throw error.response?.data || error.message;
        }
    },

    // Logout user
    logout: () => {
        localStorage.removeItem('authToken');
        localStorage.removeItem('user');
    },

    // Get current user from localStorage
    getCurrentUser: () => {
        const userStr = localStorage.getItem('user');
        if (userStr) {
            try {
                return JSON.parse(userStr);
            } catch (e) {
                return null;
            }
        }
        return null;
    },

    // Get token from localStorage
    getToken: () => {
        return localStorage.getItem('authToken');
    },

    // Check if user is logged in
    isAuthenticated: () => {
        const token = localStorage.getItem('authToken');
        const user = localStorage.getItem('user');
        return !!(token && user);
    }
};

export default authService;
