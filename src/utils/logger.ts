import { AxiosRequestConfig, AxiosResponse, AxiosError, } from 'axios';

export const Logger = {
  /**
   * REQUEST LOGGER
   */
  request: (
    config: AxiosRequestConfig,
  ) => {
    if (!__DEV__) {
      return;
    }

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
      'PARAMS =>',
      config.params,
    );

    console.log(
      'BODY =>',
      config.data,
    );

    console.log(
      '=========================================\n',
    );
  },





  /**
   * RESPONSE LOGGER
   */
  response: (
    response: AxiosResponse,
  ) => {
    if (!__DEV__) {
      return;
    }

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
  },





  /**
   * ERROR LOGGER
   */
  error: (
    error: AxiosError,
  ) => {
    if (!__DEV__) {
      return;
    }

    console.log(
      '\n================ API ERROR ================',
    );

    console.log(
      'METHOD =>',
      error.config?.method?.toUpperCase(),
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
  },
};