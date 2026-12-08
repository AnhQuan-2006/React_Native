
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Header() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>MY NOTEBOOK</Text>
      <Text style={styles.subtitle}>Sổ tay cá nhân</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    paddingVertical: 15,
    borderBottomWidth: 1,
    borderBottomColor: '#dddddd',
    marginBottom: 15
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#222222'
  },
  subtitle: {
    fontSize: 14,
    color: '#777777',
    marginTop: 4
  }
});
