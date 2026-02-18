import { create } from 'zustand';
import api from '../services/api';

const useStore = create((set, get) => ({
    user: null,
    isAuthenticated: false,
    isLoading: true,
    error: null,

    // Auth Actions
    setUser: (user) => set({ user, isAuthenticated: !!user }),

    login: async (email) => {
        set({ isLoading: true, error: null });
        try {
            const { data } = await api.post('/auth/login', { email });
            localStorage.setItem('token', data.token);
            set({ user: data.user, isAuthenticated: true, isLoading: false });
            return data.user;
        } catch (err) {
            set({ error: err.response?.data?.message || 'Login failed', isLoading: false });
            throw err;
        }
    },

    devLogin: async () => {
        set({ isLoading: true, error: null });
        try {
            const { data } = await api.post('/auth/dev');
            localStorage.setItem('token', data.token);
            set({ user: data.user, isAuthenticated: true, isLoading: false });
            return data.user;
        } catch (err) {
            set({ error: err.response?.data?.message || 'Dev login failed', isLoading: false });
            throw err;
        }
    },


    register: async (userData) => {
        set({ isLoading: true, error: null });
        try {
            const { data } = await api.post('/auth/register', userData);
            localStorage.setItem('token', data.token);
            set({ user: data.user, isAuthenticated: true, isLoading: false });
            return data.user;
        } catch (err) {
            set({ error: err.response?.data?.message || 'Registration failed', isLoading: false });
            throw err;
        }
    },

    logout: () => {
        localStorage.removeItem('token');
        set({ user: null, isAuthenticated: false });
    },

    checkAuth: async () => {
        // BYPASS FOR TESTING - AS REQUESTED
        // If no token, set mock user immediately
        const token = localStorage.getItem('token');
        if (!token) {
            set({
                user: {
                    id: 'dev-bypass',
                    name: 'Test Voyager',
                    email: 'voyager@bgu.ac.in',
                    department: 'ENG',
                    role: 'admin'
                },
                isAuthenticated: true,
                isLoading: false
            });
            return;
        }

        set({ isLoading: true });
        try {
            const { data } = await api.get('/auth/me');
            set({ user: data.user, isAuthenticated: true, isLoading: false });
        } catch (err) {
            console.error("Auth check failed:", err);
            // Fallback to mock user on error too for testing flow
            set({
                user: {
                    id: 'dev-bypass',
                    name: 'Test Voyager',
                    email: 'voyager@bgu.ac.in',
                    department: 'ENG',
                    role: 'admin'
                },
                isAuthenticated: true,
                isLoading: false
            });
        }
    }
}));

export default useStore;
