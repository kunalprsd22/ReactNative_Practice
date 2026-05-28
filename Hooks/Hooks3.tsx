import React, { useState, memo } from 'react';
import { View, Text, Button } from 'react-native';

const Child = memo(({ value }: { value: string }) => {
  console.log("Child rendered");
  return <Text>{value}</Text>;
});

function Hooks3() {
  const [count, setCount] = useState(0);

  return (
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <Text>Count: {count}</Text>
      <Button title="Add" onPress={() => setCount(count + 1)} />

      <Child value="Hello Jacky" />
    </View>
  );
}


export default Hooks3;


//Without Memo Example

// const Child = ({ value }: { value: string }) => {
//   console.log("Child rendered");
//   return <Text>{value}</Text>;
// };

// function Hooks3() {
//   const [count, setCount] = useState(0);

//   return (
//     <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
//       <Text>Count: {count}</Text>
//       <Button title="Add" onPress={() => setCount(count + 1)} />
//       <Child value="Hello Jacky" />
//     </View>
//   );
// }