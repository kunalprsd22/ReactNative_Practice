import React from 'react';
import { View, Text, Button } from 'react-native';
import { RouteProp, useRoute, useNavigation } from '@react-navigation/native';
import { RootStackParamList } from '../types/navigation';
import { NativeStackNavigationProp } from '@react-navigation/native-stack';

type DetailsRouteProp = RouteProp<RootStackParamList, 'Details'>;
type DetailsNavProp = NativeStackNavigationProp<
  RootStackParamList,
  'Details'
>;

const DetailsScreen = () => {
  const route = useRoute<DetailsRouteProp>();
  const navigation = useNavigation<DetailsNavProp>();

  const { userId, name } = route.params;


  function handleGoBack() {
    navigation.goBack();
    navigation.popTo('Intro');
    //navigation.navigate('Intro');
  }

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Details Screen</Text>
      <Text>User ID: {userId}</Text>
      <Text>Name: {name}</Text>

      <Button title="Go Back" onPress={handleGoBack} />
    </View>
  );
};

export default DetailsScreen;