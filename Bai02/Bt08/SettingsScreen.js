
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Switch,
} from 'react-native';

export default function SettingsScreen({ navigation }) {
  const [notifications, setNotifications] = useState(true);

  return (
    <View style={styles.container}>
      <TouchableOpacity
        style={styles.backButton}
        onPress={() => navigation.navigate('Trang chủ')}
      >
        <Text style={styles.backText}>‹ Quay lại</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.icon}>⚙️</Text>

        <Text style={styles.title}>Cài đặt ứng dụng</Text>

        <View style={styles.settingItem}>
          <View style={styles.settingInfo}>
            <Text style={styles.settingTitle}>
              🔔 Thông báo
            </Text>

            <Text style={styles.settingDescription}>
              Nhận thông báo về các địa điểm du lịch.
            </Text>
          </View>

          <Switch
            value={notifications}
            onValueChange={setNotifications}
            trackColor={{
              false: '#CCCCCC',
              true: '#87CECE',
            }}
            thumbColor={notifications ? '#087E8B' : '#F4F4F4'}
          />
        </View>

        <View style={styles.settingItem}>
          <View>
            <Text style={styles.settingTitle}>
              🌐 Ngôn ngữ
            </Text>

            <Text style={styles.settingDescription}>
              Tiếng Việt
            </Text>
          </View>
        </View>

        <View style={styles.settingItem}>
          <View>
            <Text style={styles.settingTitle}>
              📱 Phiên bản ứng dụng
            </Text>

            <Text style={styles.settingDescription}>
              TravellingApp 1.0.0
            </Text>
          </View>
        </View>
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
    padding: 20,
    borderRadius: 15,
  },
  icon: {
    fontSize: 45,
    textAlign: 'center',
    marginBottom: 10,
  },
  title: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#087E8B',
    textAlign: 'center',
    marginBottom: 25,
  },
  settingItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#EEEEEE',
    paddingVertical: 17,
  },
  settingInfo: {
    flex: 1,
    marginRight: 10,
  },
  settingTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#183B3E',
  },
  settingDescription: {
    fontSize: 13,
    color: '#777777',
    marginTop: 6,
  },
});
