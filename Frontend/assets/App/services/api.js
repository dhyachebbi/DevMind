import axios from 'axios';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { Platform } from 'react-native';

// Automatic IP selection:
// - Android Emulator: 10.0.2.2 (localhost bridge)
// - iOS/Physical devices: PC's WiFi IP
const BASE_URL = Platform.OS === 'android'
    ? 'http://10.0.2.2:5000/api'
    : 'http://192.168.0.8:5000/api';

const api = axios.create({
    baseURL: BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 300000000,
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

export const createChat = async (title) => {
    try {
        const response = await api.post('/chat', { title });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : error;
    }
};

export const getUserChats = async () => {
    try {
        const response = await api.get('/chat');
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : error;
    }
};

export const getChatMessages = async (chatId) => {
    try {
        const response = await api.get(`/chat/${chatId}/messages`);
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : error;
    }
};

export const sendMessage = async (chatId, content) => {
    try {
        const response = await api.post(`/chat/${chatId}/messages`, { content });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : error;
    }
};

export const sendSingleMessage = async (content, chatId = null) => {
    try {
        const response = await api.post('/chat/send', { content, chat_id: chatId });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : error;
    }
};

export const executeCode = async (code, language) => {
    try {
        const response = await api.post('/code/execute', { code, language });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : error;
    }
};

// Onboarding APIs
export const saveOnboardingProfile = async (profileData) => {
    try {
        const response = await api.post('/onboarding/profile', profileData);
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : error;
    }
};

export const generateCourse = async () => {
    try {
        const response = await api.post('/onboarding/generate-course', {}, {
            timeout: 300000 // 5 minutes
        });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : error;
    }
};

export const getCourse = async () => {
    try {
        const response = await api.get('/onboarding/course');
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : error;
    }
};

export const generateLessonContent = async (lessonId, lessonTitle, moduleTitle, language) => {
    try {
        const response = await api.post(`/onboarding/lessons/${lessonId}/generate`, {
            lesson_title: lessonTitle,
            module_title: moduleTitle,
            language: language
        }, {
            timeout: 300000 // 5 minutes for lesson generation
        });
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : error;
    }
};

// ==================== ML RECOMMENDATION API ====================

export const getRecommendation = async (performanceData) => {
    try {
        const response = await api.post('/recommendation/recommend', performanceData);
        return response.data;
    } catch (error) {
        console.error('Recommendation error:', error);
        throw error.response ? error.response.data : error;
    }
};

export const getModelStatus = async () => {
    try {
        const response = await api.get('/recommendation/model/status');
        return response.data;
    } catch (error) {
        throw error.response ? error.response.data : error;
    }
};

export default api;
