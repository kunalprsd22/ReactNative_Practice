import { useState } from 'react';
import { LoginUseCase } from '../../domain/usecases/LoginUseCase';
import { AuthRepositoryImpl } from '../../data/repositories/AuthRepositoryImpl';

const repository =
  new AuthRepositoryImpl();

const loginUseCase =
  new LoginUseCase(repository);

export const useLogin = () => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleLogin = async (
    email: string,
    password: string,
  ) => {
    try {
      setLoading(true);
      setError('');

      const user =
        await loginUseCase.execute(
          email,
          password,
        );

      console.log('USER =>', user);

      // navigation
      // redux update
      // token save

    } catch (err) {
      setError('Login failed');
    } finally {
      console.log('failed');
    }
  };

  return {
    loading,
    error,
    handleLogin,
  };
};