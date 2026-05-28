import React from 'react';
import {View, StyleSheet } from 'react-native';

type Props = {
  children: React.ReactNode;
};

const AuthTemplate = ({
  children,
}: Props) => {
  return (
    <View style={styles.container}>
      {children}
    </View>
  );
};

export default AuthTemplate;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
  },
});