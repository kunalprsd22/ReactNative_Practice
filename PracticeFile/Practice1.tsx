
import { StatusBar, StyleSheet, Text, useColorScheme, View } from 'react-native';
import {
  SafeAreaProvider,
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

function Practice1() {
  const isDarkMode = useColorScheme() === 'dark';

  return (
    <SafeAreaProvider>
      <StatusBar barStyle={isDarkMode ? 'light-content' : 'dark-content'} />
      <AppContent />
    </SafeAreaProvider>
  );
}

function AppContent() {
  const safeAreaInsets = useSafeAreaInsets();

  return (
  <View style={{ flex: 1, backgroundColor: '#9e1313' }}>
    <View style={styles.container}>
      <Text>Hello World 👋</Text>
      <Text>Hello World Kunal 👋</Text>
    </View>
    <View style={styles.footer}>
      <Text>New View Outside</Text>
    </View>
  </View>
);
}

const styles = StyleSheet.create({
  container: {
    //flex: 1,
    //justifyContent: 'center',  // vertical center
    //alignItems: 'left',
    top: 60, 
    paddingHorizontal: 20,
    backgroundColor: '#21b435', 
    //borderRadius: 10,  // horizontal center
  },
  footer: {
  //padding: 40,
  top: 60,
  backgroundColor: '#ccc',
   }
});

export default Practice1;
