import React from 'react';
import {StyleSheet, Text, View} from 'react-native';
import {COLORS} from '../constants';

export default function AboutScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>About CarPoolyn</Text>
      <Text style={styles.text}>
        This is a React Native based ride sharing app.
      </Text>
      <Text style={styles.text}>Version: 1.0.0</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    alignItems: 'center',
    justifyContent: 'center',
    padding: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: COLORS.purpleHeart,
    marginBottom: 20,
  },
  text: {
    fontSize: 16,
    color: COLORS.black,
    textAlign: 'center',
    marginBottom: 10,
  },
});
