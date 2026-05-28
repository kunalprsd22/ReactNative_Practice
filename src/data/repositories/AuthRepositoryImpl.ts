import { AuthRepository } from '../../domain/repositories/AuthRepository';
import { loginRequest } from '../datasource/authApi';

export class AuthRepositoryImpl implements AuthRepository
{
  async login(
    email: string,
    password: string,
  ) {
    const response = await loginRequest(
      email,
      password,
    );

    return {
      id: response.user.to,
      name: response.user.name,
      token: response.token
    };
  }
}