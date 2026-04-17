import axios from 'axios';

const BASE_URL = 'http://localhost:8080/api';

const api = axios.create({
  baseURL: BASE_URL,
});

// Auto attach token to every request
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Auth
export const register = (data) => api.post('/auth/register', data);
export const login = (data) => api.post('/auth/login', data);

// Transactions
export const getTransactions = () => api.get('/transactions');
export const addTransaction = (data) => api.post('/transactions', data);
export const deleteTransaction = (id) => api.delete(`/transactions/${id}`);
export const getSummary = () => api.get('/transactions/summary');

// Slot Booking
export const getSlots = () => api.get('/slots');
export const bookSlot = (data) => api.post('/slots/book', data);
export const cancelSlot = (id) => api.put(`/slots/cancel/${id}`);

// ClarityBot
export const askClarityBot = (message) =>
  api.post('/claritybot/ask', { message });

export default api;