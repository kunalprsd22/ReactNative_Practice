import React from 'react';
import { View, Text, Button } from 'react-native';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';
import { RootStackParamList } from '../types/navigation';
import { useNavigation } from '@react-navigation/native';

type IntroNavProp = NativeStackNavigationProp<
  RootStackParamList,
  'Intro'
>;

const IntroScreen = () => {
  const navigation = useNavigation<IntroNavProp>();

  const handleNext = () => {
    console.log("Mounted or count changed");
     navigation.navigate('LoginForm');
  };

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Intro Screen</Text>
      <Button title="Go to Login" onPress={handleNext} />
    </View>
  );
};

export default IntroScreen;