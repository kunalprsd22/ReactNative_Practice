import React, { useState } from 'react';
import { View } from 'react-native';
import InputField from '../molecules/InputField';
import Button from '../atoms/Button';

type Props = Readonly<{
  loading: boolean;

  onLogin: (
    email: string,
    password: string,
  ) => void;
}>;

const LoginForm = ({
  loading,
  onLogin,
}: Props) => {
  const [email, setEmail] =
    useState('');

  const [password, setPassword] =
    useState('');

  return (
    <View>
      <InputField
        label="Email"
        placeholder="Enter email"
        value={email}
        onChangeText={setEmail}
        keyboardType="email-address"
      />

      <InputField
        label="Password"
        placeholder="Enter password"
        value={password}
        onChangeText={setPassword}
        secureTextEntry
      />

      <Button
        title={
          loading ? 'Loading...' : 'Login'
        }
        onPress={() =>
          onLogin(email, password)
        }
      />
    </View>
  );
};

export default LoginForm;