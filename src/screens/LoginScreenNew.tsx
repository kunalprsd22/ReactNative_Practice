import React from 'react';
import LoginForm from '../components/organisms/LoginForm';
import AuthTemplate from '../components/templates/AuthTemplate';
import { useLogin } from '../presentation/auth/useLogin';

const LoginScreenNew = () => {
  const { loading, error, handleLogin, } = useLogin();

  return (
    <AuthTemplate>
      <LoginForm
        loading={loading}
        onLogin={handleLogin}
      />
    </AuthTemplate>
  );
};

export default LoginScreenNew;