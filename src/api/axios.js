import axios from 'axios';

const api = axios.create({
  baseURL: 'https://dev.woliba.io/v1',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

api.interceptors.request.use(
  (config) => {
    try {
      const saved = JSON.parse(localStorage.getItem('woli_registration'));
      if (saved?.token) {
        config.headers.Authorization = `Bearer ${saved.token}`;
      }
    } catch {}

    return config;
  },
  (error) => Promise.reject(error)
);

api.interceptors.response.use(
  (response) => response,
  (error) => Promise.reject(error)
);

export default api;
