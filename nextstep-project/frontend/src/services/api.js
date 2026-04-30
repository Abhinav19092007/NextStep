import axios from 'axios';

// API base URL - change this to your backend server URL
const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for adding auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for handling errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token');
      window.location.href = '/#/register';
    }
    return Promise.reject(error);
  }
);

// API endpoints
export const careerAPI = {
  // Get all careers
  getAllCareers: () => api.get('/careers'),
  
  // Get career by ID
  getCareerById: (id) => api.get(`/careers/${id}`),
  
  // Get careers by category
  getCareersByCategory: (category) => api.get(`/careers/category/${category}`),
  
  // Search careers
  searchCareers: (query) => api.get(`/careers/search?q=${query}`),
  
  // Get recommendations
  getRecommendations: (profile) => api.post('/careers/recommend', profile),
};

export const userAPI = {
  // User registration
  register: (userData) => api.post('/users/register', userData),
  
  // User login
  login: (credentials) => api.post('/users/login', credentials),

  // OAuth via Firebase ID token
  oauth: (idToken) => api.post('/users/oauth', { idToken }),
  
  // Get user profile
  getProfile: () => api.get('/users/profile'),
  
  // Update user profile
  updateProfile: (profileData) => api.put('/users/profile', profileData),
  
  // Save career to dashboard
  saveCareer: (careerId) => api.post(`/users/save-career/${careerId}`),
  
  // Remove saved career
  removeSavedCareer: (careerId) => api.delete(`/users/saved-careers/${careerId}`),
  
  // Get saved careers
  getSavedCareers: () => api.get('/users/saved-careers'),
};

export const roadmapAPI = {
  // Get roadmap for a career
  getRoadmap: (careerId) => api.get(`/roadmaps/${careerId}`),
  
  // Track roadmap progress
  updateProgress: (roadmapId, stepId, completed) => 
    api.put(`/roadmaps/${roadmapId}/progress`, { stepId, completed }),
};

export default api;
