
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function ContactScreen({ navigation }) {
  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.navigate('Trang chủ')}
      >
        <Text style={styles.backText}>‹ Quay lại</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.icon}>📩</Text>

        <Text style={styles.title}>Thông tin liên hệ</Text>

        <View style={styles.infoBox}>
          <Text style={styles.label}>👨‍🎓 Sinh viên</Text>
          <Text style={styles.value}>Nguyễn Anh Quân</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>🏫 Lớp</Text>
          <Text style={styles.value}>CĐ-CNTT18A</Text>
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.label}>📱 Ứng dụng</Text>
          <Text style={styles.value}>TravellingApp</Text>
        </View>

        <Text style={styles.footer}>
          Cảm ơn bạn đã sử dụng TravellingApp!
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F8F8',
  },
  backButton: {
    backgroundColor: '#087E8B',
    paddingVertical: 10,
    paddingHorizontal: 16,
    borderRadius: 10,
    alignSelf: 'flex-start',
    margin: 15,
  },
  backText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  content: {
    backgroundColor: '#FFFFFF',
    margin: 15,
    marginTop: 5,
    padding: 22,
    borderRadius: 15,
  },
  icon: {
    fontSize: 48,
    textAlign: 'center',
    marginBottom: 12,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#087E8B',
    textAlign: 'center',
    marginBottom: 25,
  },
  infoBox: {
    backgroundColor: '#EAF6F5',
    padding: 15,
    borderRadius: 10,
    marginBottom: 13,
  },
  label: {
    fontSize: 14,
    color: '#718184',
    marginBottom: 6,
  },
  value: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#183B3E',
  },
  footer: {
    color: '#087E8B',
    textAlign: 'center',
    fontWeight: 'bold',
    marginTop: 20,
  },
});
