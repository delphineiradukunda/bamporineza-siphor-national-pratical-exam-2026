import axios from 'axios';

const API_BASE_URL = 'http://localhost:3001/api';

const api = axios.create({
  baseURL: API_BASE_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
};

export const stockAPI = {
  // Stock In
  addStockIn: (data) => api.post('/stock-in', data),
  getStockIn: () => api.get('/stock-in'),
  updateStockIn: (id, data) => api.put(`/stock-in/${id}`, data),
  deleteStockIn: (id) => api.delete(`/stock-in/${id}`),
  
  // Stock Out
  addStockOut: (data) => api.post('/stock-out', data),
  getStockOut: () => api.get('/stock-out'),
  updateStockOut: (id, data) => api.put(`/stock-out/${id}`, data),
  deleteStockOut: (id) => api.delete(`/stock-out/${id}`),
  
  // Reports and Search
  getReport: () => api.get('/report'),
  search: (query, type) => api.get(`/search?query=${query}&type=${type}`),
};

export default api;