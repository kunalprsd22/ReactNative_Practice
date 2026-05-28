
import React, { useState, useEffect } from 'react';
import { View, Text, Button } from 'react-native';

function Hooks2() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    console.log("Mounted or count changed");

    return () => {
      console.log("Cleanup");
      console.log("Count value at cleanup:", count)
    };
  }, [count]);

  return (
    <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1 }}>
      <Text>{count}</Text>
      <Button title="Add 1me" onPress={() => setCount(count + 1)} />
    </View>
  );
}

export default Hooks2;