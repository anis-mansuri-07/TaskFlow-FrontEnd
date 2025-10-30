// src/api/apiClient.ts
import axios from 'axios';

const apiClient = axios.create({
  // We use /api as the base, which the Vite proxy will catch
  baseURL: '/api',
  headers: {
    'Content-Type': 'application/json',
  },
});

export default apiClient;