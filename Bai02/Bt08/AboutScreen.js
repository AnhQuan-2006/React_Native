
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
} from 'react-native';

export default function AboutScreen({ navigation }) {
  return (
    <ScrollView style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.navigate('Trang chủ')}
      >
        <Text style={styles.backText}>‹ Quay lại</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.icon}>🌍</Text>

        <Text style={styles.title}>
          Giới thiệu TravellingApp
        </Text>

        <Text style={styles.description}>
          TravellingApp là ứng dụng khám phá địa điểm
          du lịch, giúp người dùng tìm hiểu những địa
          danh nổi tiếng tại Việt Nam.
        </Text>

        <Text style={styles.heading}>
          Chức năng chính
        </Text>

        <Text style={styles.feature}>🏖️ Khám phá địa điểm du lịch</Text>
        <Text style={styles.feature}>❤️ Lưu địa điểm yêu thích</Text>
        <Text style={styles.feature}>📍 Xem thông tin chi tiết</Text>
        <Text style={styles.feature}>👤 Quản lý thông tin cá nhân</Text>

        <Text style={styles.footer}>
          TravellingApp - Khám phá Việt Nam!
        </Text>
      </View>
    </ScrollView>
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
    fontSize: 55,
    textAlign: 'center',
    marginBottom: 15,
  },
  title: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#087E8B',
    textAlign: 'center',
    marginBottom: 18,
  },
  description: {
    fontSize: 15,
    color: '#53666A',
    lineHeight: 25,
    textAlign: 'center',
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#183B3E',
    marginTop: 25,
    marginBottom: 12,
  },
  feature: {
    fontSize: 15,
    color: '#53666A',
    marginBottom: 14,
  },
  footer: {
    color: '#087E8B',
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 25,
  },
});
