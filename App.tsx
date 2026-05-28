import React from 'react';
import {
  SafeAreaProvider,
  SafeAreaView,
} from 'react-native-safe-area-context';
import AppNavigator from './src/navigation/AppNavigator';


function App() {
  return (
    <AppNavigator />
  );
}

export default App;