import axios from 'axios';
import { Log } from '../../../logging_middleware';

// Resolve configuration values from Vite environment setup
const API_URL = import.meta.env.VITE_NOTIFICATION_API_URL || 'http://4.224.186.213/evaluation-service';
const API_TOKEN = import.meta.env.VITE_NOTIFICATION_API_TOKEN;

/**
 * Centered Axios instance configured for Campus Notifications API
 */
const api = axios.create({
  baseURL: API_URL.replace(/\/$/, ''),
  timeout: 15000, // 15 seconds timeout
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request Interceptor
api.interceptors.request.use(
  async (config) => {
    if (API_TOKEN) {
      config.headers['Authorization'] = `Bearer ${API_TOKEN}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    const status = error.response ? error.response.status : null;
    const originalRequest = error.config;
    const url = originalRequest ? originalRequest.url : 'unknown';
    
    let errMsg = `API error on request to [${url}]: `;
    if (error.code === 'ECONNABORTED') {
      errMsg += 'Request timed out after 15 seconds';
    } else if (!error.response) {
      errMsg += 'Network connection failure';
    } else {
      errMsg += `Server responded with status ${status} (${error.response.statusText || 'Error'})`;
    }

    // Fire log in background (don't block the UI thread response)
    Log('frontend', 'error', 'api-client', errMsg).catch((logErr) => {
      console.error('Failed to dispatch error log via middleware:', logErr.message);
    });

    return Promise.reject(error);
  }
);

export default api;
