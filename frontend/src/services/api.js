import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001';

const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 30000, // 30 seconds timeout for image uploads
});

// Request interceptor
api.interceptors.request.use(
  (config) => {
    // Add any auth headers here if needed
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

// API Functions
export const uploadImage = async (formData) => {
  try {
    const response = await api.post('/api/upload', formData, {
      headers: {
        'Content-Type': 'multipart/form-data',
      },
    });
    
    // Handle both old and new response formats
    if (response.data.success) {
      return response.data;
    } else {
      // Legacy format support
      return {
        success: true,
        data: response.data
      };
    }
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to upload image');
  }
};

export const getRecommendations = async (diseaseName) => {
  try {
    const response = await api.get(`/api/recommendations/${diseaseName}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to get recommendations');
  }
};

export const getHistory = async () => {
  try {
    const response = await api.get('/api/history');
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to get history');
  }
};

export const deleteHistoryItem = async (id) => {
  try {
    const response = await api.delete(`/api/history/${id}`);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to delete history item');
  }
};

export const saveDetectionResult = async (resultData) => {
  try {
    const response = await api.post('/api/history', resultData);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to save detection result');
  }
};

export const sendChatMessage = async (message, context = {}) => {
  try {
    const response = await api.post('/api/chat', {
      message,
      context
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.message || 'Failed to send chat message');
  }
};

export default api;
