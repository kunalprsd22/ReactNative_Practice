import { View, Text, Button, StyleSheet, TextInput, ActivityIndicator, Alert } from 'react-native';
import React, { useState, useEffect } from 'react';
import { useNavigation } from '@react-navigation/native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import axios from 'axios';

type LoginNavProp = NativeStackNavigationProp<
  RootStackParamList,
  'Login'
>;

type ProductResponse = {
  data: Product;
};

type Product = {
  id: string;
  collection_id: string;
  project_id: number;
  app_user_id: number | null;
  created_by: number;
  created_at: string;
  updated_at: string;
  deleted_at: string | null;
};


const LoginScreen = () => {
  const navigation = useNavigation<LoginNavProp>();

  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [product, setProduct] = useState<Product | null>(
  null
);

  useEffect(() => {
     console.log('Login Screen Opened');
   }, []);

   useEffect(() => {
    if (product) {
      console.log('Product ID:', product.id);
      console.log('Collection:', product.collection_id);
    }
  }, [product]);


   const handleLogin = async () => {
    // Validation
    if (email.trim() === '' || password.trim() === '') {
      Alert.alert('Error', 'Please enter email and password');
      return;
    }

    try {
      setLoading(true);

      // API Call
      const response = await axios.post<ProductResponse>(
        'https://reqres.in/api/collections/products/records',
        {
          "data": {}
        },
        {
          headers: {
            'Content-Type': 'application/json',
            'x-api-key': 'pro_c157606a77cd8a953f2dae98c3154dbfdeed21f7da16a45d0850ea1be01d3286',
            'X-Reqres-Env': 'prod'
          },
        }
      );

      console.log('Response:', response.data);
      
      setProduct(response.data.data);
      //console.log(  'Data:',response.data.data.id);
      setLoading(false);

      Alert.alert('Success', 'Login Successful');

      navigation.navigate('Details', {
        userId: 101,
        name: email,
      });
    } catch (error: any) {
      setLoading(false);

      console.log('Error:', error?.response?.data);

      Alert.alert(
        'Login Failed',
        error?.response?.data?.error || 'Something went wrong'
      );
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Login Screen</Text>

      <TextInput
        placeholder="Enter Email"
        value={email}
        onChangeText={setEmail}
        style={styles.input}
        keyboardType="email-address"
        autoCapitalize="none"
      />

      <TextInput
        placeholder="Enter Password"
        value={password}
        onChangeText={setPassword}
        style={styles.input}
        secureTextEntry
      />

      {loading ? (
        <ActivityIndicator size="large" />
      ) : (
        <Button title="Login" onPress={handleLogin} />
      )}
    </View>
  );
};

export default LoginScreen;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    marginBottom: 20,
    textAlign: 'left',
    fontWeight: 'bold',
  },
  input: {
    borderWidth: 1,
    borderColor: '#999',
    borderRadius: 8,
    padding: 12,
    marginBottom: 15,
  },
});