import axios from 'axios';
import { Logger } from '../utils/logger';

export const api = axios.create({
  baseURL: 'https://example.com/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});


 /**
 * REQUEST INTERCEPTOR
 */

api.interceptors.request.use(
  config => {
    Logger.request(config);
    return config;
  },

  error => {
    Logger.error(error);
    return Promise.reject(error);
  },
);

/**
 * RESPONSE INTERCEPTOR
 */
api.interceptors.response.use(
  response => {
    Logger.response(response);
    return response;
  },

  error => {
    Logger.error(error);
    return Promise.reject(error);
  },
);