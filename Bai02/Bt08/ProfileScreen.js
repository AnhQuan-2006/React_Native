
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

import TravelHeader from './TravelHeader';
import ProfileInfo from './ProfileInfo';

export default function ProfileScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <TravelHeader navigation={navigation} title="Thông tin cá nhân" />
      <Text style={styles.heading}>Hồ sơ của tôi</Text>
      <ProfileInfo />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F4F8F8' },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginHorizontal: 18,
    marginTop: 22,
    color: '#183B3E',
  },
});
