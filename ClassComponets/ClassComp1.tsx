import React, { Component } from 'react';
import { Text, Button, View, StyleSheet } from 'react-native';

type State = {
  count: number;
};

class ClassComp1 extends Component<{}, State> {
  constructor(props: {}) {
    super(props);
    this.state = {
      count: 0,
    };
  }

  handleIncrement = () => {
    this.setState(prevState => ({
      count: prevState.count + 1,
    }));
  };

  render() {
    return (
      <View style={styles.container}>
        <Text style={styles.text}>{this.state.count}</Text>
        <Button title="Add kk1" onPress={this.handleIncrement} />
      </View>
    );
  }
}

export default ClassComp1;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    fontSize: 24,
    marginBottom: 10,
  },
});