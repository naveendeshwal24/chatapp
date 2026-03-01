import axios from 'axios';
import store from '@/store';
import { setTokens, logout, startRefresh, finishRefresh } from '@/store/slices/authSlice';

let isRefreshing = false;
let refreshQueue: Array<() => void> = [];

const axiosInstance = axios.create({
  baseURL: '/api',
  timeout: 10000,
});

axiosInstance.interceptors.request.use(
  config => {
    const state = store.getState();
    const token = state.auth.accessToken;
    if (token) config.headers['Authorization'] = `Bearer ${token}`;
    return config;
  },
  error => Promise.reject(error)
);

axiosInstance.interceptors.response.use(
  response => response,
  async error => {
    const originalRequest = error.config;
    if (error.response?.status === 401 && !originalRequest._retry) {
      if (!isRefreshing) {
        isRefreshing = true;
        store.dispatch(startRefresh());
        try {
          const { data } = await axios.post('/api/auth/refresh', {
            refreshToken: store.getState().auth.refreshToken,
          });
          store.dispatch(finishRefresh(data));
          isRefreshing = false;
          refreshQueue.forEach(cb => cb());
          refreshQueue = [];
          originalRequest._retry = true;
          return axiosInstance(originalRequest);
        } catch (e) {
          store.dispatch(logout());
          isRefreshing = false;
          refreshQueue = [];
          return Promise.reject(e);
        }
      }
      return new Promise(resolve => {
        refreshQueue.push(() => {
          originalRequest._retry = true;
          resolve(axiosInstance(originalRequest));
        });
      });
    }
    return Promise.reject(error);
  }
);

export default axiosInstance;
