import axios from 'axios';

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
    console.log(
      '\n================ REQUEST ================',
    );

    console.log(
      'METHOD =>',
      config.method?.toUpperCase(),
    );

    console.log(
      'FULL URL =>',
      `${config.baseURL}${config.url}`,
    );

    console.log(
      'HEADERS =>',
      config.headers,
    );

    console.log(
      'BODY =>',
      config.data,
    );

    console.log(
      '=========================================\n',
    );

    return config;
  },

  error => {
    console.log(
      'REQUEST ERROR =>',
      error,
    );

    return Promise.reject(error);
  },
);

/**
 * RESPONSE INTERCEPTOR
 */
api.interceptors.response.use(
  response => {
    console.log(
      '\n================ RESPONSE ================',
    );

    console.log(
      'URL =>',
      `${response.config.baseURL}${response.config.url}`,
    );

    console.log(
      'STATUS =>',
      response.status,
    );

    console.log(
      'RESPONSE DATA =>',
      response.data,
    );

    console.log(
      '==========================================\n',
    );

    return response;
  },

  error => {
    console.log(
      '\n================ API ERROR ================',
    );

    console.log(
      'URL =>',
      `${error.config?.baseURL}${error.config?.url}`,
    );

    console.log(
      'STATUS =>',
      error.response?.status,
    );

    console.log(
      'ERROR RESPONSE =>',
      error.response?.data,
    );

    console.log(
      'MESSAGE =>',
      error.message,
    );

    console.log(
      '===========================================\n',
    );

    return Promise.reject(error);
  },
);