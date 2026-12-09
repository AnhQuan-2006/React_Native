
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProfileInfo() {
  return (
    <View style={styles.card}>
      <View style={styles.avatar}>
        <Text style={styles.avatarText}>👨‍🎓</Text>
      </View>

      <Text style={styles.name}>Nguyễn Anh Quân</Text>
      <Text style={styles.role}>Sinh viên</Text>

      <View style={styles.line} />
      <Text style={styles.info}>🏫 Lớp: CĐ-CNTT18A</Text>
      <Text style={styles.info}>📱 Ứng dụng: TravellingApp</Text>
      <Text style={styles.info}>🌍 Khám phá và yêu thích địa điểm du lịch</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    margin: 18,
    padding: 22,
    borderRadius: 16,
    alignItems: 'center',
    elevation: 3,
  },
  avatar: {
    width: 95,
    height: 95,
    borderRadius: 50,
    backgroundColor: '#DDF2F0',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: { fontSize: 48 },
  name: {
    fontSize: 21,
    fontWeight: 'bold',
    marginTop: 15,
    color: '#183B3E',
  },
  role: { color: '#087E8B', marginTop: 5 },
  line: {
    height: 1,
    backgroundColor: '#eee',
    width: '100%',
    marginVertical: 20,
  },
  info: { alignSelf: 'flex-start', marginBottom: 14, color: '#455A64' },
});
