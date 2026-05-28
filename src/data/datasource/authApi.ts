import { api } from '../../service/api';

export const loginRequest = async (
  email: string,
  password: string,
) => {
  const response = await api.post(
    '/login',
    {
      email,
      password,
    },
  );

  return response.data;
};