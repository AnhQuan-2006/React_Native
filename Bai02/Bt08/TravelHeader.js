
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

export default function TravelHeader({ navigation, title = 'TravellingApp' }) {
  const openMenu = () => {
    const drawer = navigation.getParent();
    if (drawer && drawer.openDrawer) {
      drawer.openDrawer();
    }
  };

  return (
    <View style={styles.header}>
      <TouchableOpacity onPress={openMenu}>
        <Text style={styles.menu}>☰</Text>
      </TouchableOpacity>
      <Text style={styles.title}>{title}</Text>
      <Text style={styles.icon}>✈️</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  header: {
    height: 58,
    backgroundColor: '#087E8B',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
  },
  menu: { color: '#fff', fontSize: 27 },
  title: { color: '#fff', fontSize: 20, fontWeight: 'bold' },
  icon: { fontSize: 24 },
});
