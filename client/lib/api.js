import axios from 'axios';

const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Add JWT token to requests if it exists
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('adminToken');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// API endpoints
export const authAPI = {
  login: (credentials) => api.post('/auth/login', credentials),
  logout: () => {
    localStorage.removeItem('adminToken');
  }
};

export const writingsAPI = {
  getAll: () => api.get('/writings'),
  getBySlug: (slug) => api.get(`/writings/${slug}`),
  create: (data) => api.post('/writings', data),
  update: (id, data) => api.put(`/writings/${id}`, data),
  delete: (id) => api.delete(`/writings/${id}`)
};

export const messagesAPI = {
  getAll: () => api.get('/messages'),
  create: (data) => api.post('/messages', data),
  delete: (id) => api.delete(`/messages/${id}`)
};

export const spamAPI = {
  getBlocked: () => api.get('/spam/blocked'),
  block: (data) => api.post('/spam/block', data),
  unblock: (identifier) => api.post('/spam/unblock', { identifier })
};

export default api;
