import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';

// Android Emulator: use 10.0.2.2
// iOS Simulator: use PC hostname or IP
// Physical device: use your PC's IP address
const BASE_URL = 'http://192.168.131.1:5000/api';

const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 150000, // 150 seconds timeout
});

// Add a request interceptor to attach the token
api.interceptors.request.use(
    async (config) => {
        const token = await AsyncStorage.getItem('userToken');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

export const loginFirebase = async (idToken) => {
    try {
        const response = await api.post('/auth/login', { idToken });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : error;
    }
};

export const registerFirebase = async (idToken, profileData) => {
    try {
        const response = await api.post('/auth/register-firebase', { idToken, profile: profileData });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : error;
    }
};

export const loginLocal = async (email, password) => {
    try {
        const response = await api.post('/auth/login-local', { email, password });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : error;
    }
};

export const registerLocal = async (email, password, username) => {
    try {
        const response = await api.post('/auth/register', { email, password, username });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : error;
    }
};

export const getProfile = async (uid) => {
    try {
        const response = await api.get(`/user/${uid}`);
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : error;
    }
};

export default api;
