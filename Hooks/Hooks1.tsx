import React, { useState } from 'react';
import { Text, Button, View, StyleSheet } from 'react-native';

function Hooks1() {
  const [count, setCount] = useState(0);

  return (
    <View style={styles.container}>
      <Text style={styles.text}>{count}</Text>
      <Button title="Add" onPress={() => setCount(count + 1)} />
    </View>
  );
}

export default Hooks1;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',  // vertical center
    alignItems: 'center',      // horizontal center
  },
  text: {
    fontSize: 24,
    marginBottom: 10,
  },
});