
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  StatusBar,
  AppState,
} from 'react-native';

import NetInfo from '@react-native-community/netinfo';

export default function App() {
  const [appStatus, setAppStatus] = useState(
    AppState.currentState || 'active'
  );

  const [networkConnected, setNetworkConnected] = useState(false);
  const [networkType, setNetworkType] = useState('Đang kiểm tra...');
  const [internetReachable, setInternetReachable] = useState(null);

  const [events, setEvents] = useState([]);

  // Thêm sự kiện vào lịch sử, chỉ giữ 5 sự kiện gần nhất
  const addEvent = (title, description, color) => {
    const newEvent = {
      id: Date.now().toString() + Math.random(),
      title,
      description,
      time: new Date().toLocaleTimeString('vi-VN'),
      color,
    };

    setEvents(previous => [newEvent, ...previous].slice(0, 5));
  };

  useEffect(() => {
    // Lấy trạng thái mạng ban đầu
    const checkInitialNetwork = async () => {
      try {
        const state = await NetInfo.fetch();

        setNetworkConnected(state.isConnected === true);
        setNetworkType(state.type || 'unknown');
        setInternetReachable(state.isInternetReachable);

        addEvent(
          'Kiểm tra kết nối mạng',
          state.isConnected ? 'Thiết bị đang có kết nối mạng' : 'Thiết bị chưa có kết nối mạng',
          state.isConnected ? '#2EAD62' : '#E53935'
        );
      } catch (error) {
        console.log('Lỗi kiểm tra mạng:', error);
      }
    };

    checkInitialNetwork();

    // Lắng nghe thay đổi kết nối mạng
    const unsubscribeNetInfo = NetInfo.addEventListener(state => {
      const connected = state.isConnected === true;

      setNetworkConnected(connected);
      setNetworkType(state.type || 'unknown');
      setInternetReachable(state.isInternetReachable);

      addEvent(
        connected ? 'Đã kết nối mạng' : 'Mất kết nối mạng',
        connected
          ? `Loại kết nối: ${state.type}`
          : 'Thiết bị hiện không có kết nối mạng',
        connected ? '#2EAD62' : '#E53935'
      );
    });

    // Lắng nghe trạng thái ứng dụng
    const appStateSubscription = AppState.addEventListener(
      'change',
      nextState => {
        setAppStatus(nextState);

        if (nextState === 'background') {
          addEvent(
            'Ứng dụng chuyển Background',
            'Ứng dụng đã chạy xuống nền',
            '#E58B45'
          );
        } else if (nextState === 'active') {
          addEvent(
            'Ứng dụng quay lại Foreground',
            'Ứng dụng đang hoạt động trở lại',
            '#2EAD62'
          );
        } else if (nextState === 'inactive') {
          addEvent(
            'Ứng dụng chuyển Inactive',
            'Ứng dụng đang ở trạng thái không hoạt động',
            '#F0A000'
          );
        }
      }
    );

    // Hủy listener khi Component bị unmount
    return () => {
      unsubscribeNetInfo();
      appStateSubscription.remove();
    };
  }, []);

  const isConnected = networkConnected;

  const getAppStatus = () => {
    if (appStatus === 'active') return 'Foreground - Đang hoạt động';
    if (appStatus === 'background') return 'Background - Chạy nền';
    if (appStatus === 'inactive') return 'Inactive - Không hoạt động';
    return appStatus || 'Không xác định';
  };

  const getNetworkType = () => {
    const types = {
      wifi: 'Wi-Fi',
      cellular: 'Dữ liệu di động',
      ethernet: 'Ethernet',
      bluetooth: 'Bluetooth',
      vpn: 'VPN',
      none: 'Không có mạng',
      unknown: 'Không xác định',
    };

    return types[networkType] || networkType;
  };

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#FBC02D"
        barStyle="dark-content"
      />

      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          GIÁM SÁT TRẠNG THÁI THIẾT BỊ
        </Text>

        <Text style={styles.headerSubtitle}>
          DeviceStateApp
        </Text>

        <Text style={styles.student}>
          Nguyễn Anh Quân · CĐ-CNTT18A
        </Text>
      </View>

      <ScrollView contentContainerStyle={styles.content}>
        {/* Trạng thái ứng dụng */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            📱 TRẠNG THÁI ỨNG DỤNG
          </Text>

          <View style={styles.statusRow}>
            <View
              style={[
                styles.dot,
                {
                  backgroundColor:
                    appStatus === 'active' ? '#2EAD62' : '#E58B45',
                },
              ]}
            />

            <Text style={styles.statusText}>
              {getAppStatus()}
            </Text>
          </View>

          <Text style={styles.description}>
            Trạng thái hoạt động hiện tại của ứng dụng
          </Text>
        </View>

        {/* Trạng thái mạng */}
        <View style={styles.card}>
          <Text style={styles.sectionTitle}>
            🌐 TRẠNG THÁI KẾT NỐI MẠNG
          </Text>

          <View style={styles.statusRow}>
            <View
              style={[
                styles.dot,
                {
                  backgroundColor: isConnected
                    ? '#2EAD62'
                    : '#E53935',
                },
              ]}
            />

            <Text
              style={[
                styles.statusText,
                {
                  color: isConnected ? '#219653' : '#E53935',
                },
              ]}
            >
              {isConnected ? 'Đang kết nối mạng' : 'Mất kết nối mạng'}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Loại kết nối:</Text>
            <Text style={styles.infoValue}>
              {getNetworkType()}
            </Text>
          </View>

          <View style={styles.infoRow}>
            <Text style={styles.infoLabel}>Internet:</Text>
            <Text style={styles.infoValue}>
              {internetReachable === true
                ? 'Có thể truy cập'
                : internetReachable === false
                ? 'Không thể truy cập'
                : 'Chưa xác định'}
            </Text>
          </View>
        </View>

        {/* Lịch sử sự kiện */}
        <View style={styles.card}>
          <View style={styles.historyHeader}>
            <Text style={styles.sectionTitle}>
              📋 LỊCH SỬ SỰ KIỆN
            </Text>

            <View style={styles.countBadge}>
              <Text style={styles.countText}>
                {events.length}/5
              </Text>
            </View>
          </View>

          <Text style={styles.description}>
            Năm sự kiện gần nhất của ứng dụng và kết nối mạng
          </Text>

          {events.length === 0 ? (
            <Text style={styles.emptyText}>
              Chưa có sự kiện nào được ghi nhận.
            </Text>
          ) : (
            events.map((event, index) => (
              <View key={event.id} style={styles.eventItem}>
                <View
                  style={[
                    styles.eventLine,
                    { backgroundColor: event.color },
                  ]}
                />

                <View style={styles.eventContent}>
                  <Text style={styles.eventTitle}>
                    {event.title}
                  </Text>

                  <Text style={styles.eventDescription}>
                    {event.description}
                  </Text>

                  <Text style={styles.eventTime}>
                    🕒 {event.time}
                  </Text>
                </View>
              </View>
            ))
          )}
        </View>

        <Text style={styles.footer}>
          DeviceStateApp - Theo dõi trạng thái thiết bị
        </Text>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9E8',
  },

  header: {
    backgroundColor: '#FBC02D',
    paddingTop: 45,
    paddingBottom: 22,
    paddingHorizontal: 15,
    alignItems: 'center',
  },

  headerTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#493600',
    textAlign: 'center',
  },

  headerSubtitle: {
    fontSize: 15,
    color: '#674D00',
    marginTop: 7,
  },

  student: {
    fontSize: 13,
    color: '#674D00',
    marginTop: 5,
  },

  content: {
    padding: 15,
    paddingBottom: 30,
  },

  card: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 14,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#F2E5BD',
    elevation: 2,
  },

  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#5B470D',
    marginBottom: 14,
  },

  statusRow: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },

  dot: {
    width: 13,
    height: 13,
    borderRadius: 7,
    marginRight: 10,
  },

  statusText: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333333',
    flexShrink: 1,
  },

  description: {
    color: '#888888',
    fontSize: 12,
    lineHeight: 18,
  },

  infoRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 12,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#F1F1F1',
  },

  infoLabel: {
    color: '#777777',
    fontSize: 14,
  },

  infoValue: {
    color: '#333333',
    fontWeight: 'bold',
    fontSize: 14,
    flexShrink: 1,
    textAlign: 'right',
  },

  historyHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },

  countBadge: {
    backgroundColor: '#FFF0BD',
    paddingHorizontal: 12,
    paddingVertical: 5,
    borderRadius: 15,
    marginBottom: 12,
  },

  countText: {
    color: '#8A6400',
    fontWeight: 'bold',
    fontSize: 12,
  },

  eventItem: {
    flexDirection: 'row',
    marginTop: 15,
  },

  eventLine: {
    width: 4,
    borderRadius: 5,
    marginRight: 12,
  },

  eventContent: {
    flex: 1,
    backgroundColor: '#FFFCF3',
    padding: 11,
    borderRadius: 9,
  },

  eventTitle: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#333333',
  },

  eventDescription: {
    fontSize: 12,
    color: '#777777',
    marginTop: 5,
  },

  eventTime: {
    fontSize: 11,
    color: '#A17B19',
    marginTop: 7,
  },

  emptyText: {
    color: '#999999',
    textAlign: 'center',
    paddingVertical: 20,
    fontSize: 13,
  },

  footer: {
    textAlign: 'center',
    color: '#A18A50',
    fontSize: 11,
    marginTop: 5,
  },
});
