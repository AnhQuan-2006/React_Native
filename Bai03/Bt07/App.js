
import React, { useState, useEffect, useRef } from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
  AppState,
  StatusBar,
  Modal,
} from 'react-native';

import * as Location from 'expo-location';
import AsyncStorage from '@react-native-async-storage/async-storage';
import * as Clipboard from 'expo-clipboard';

import InfoCard from './components/InfoCard';
import HistoryItem from './components/HistoryItem';

const STORAGE_KEY = 'GPS_JOURNEY_HISTORY';

function calculateDistance(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const toRad = value => value * Math.PI / 180;

  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);

  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) *
    Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) ** 2;

  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

function formatTime(date) {
  return date.toLocaleString('vi-VN');
}

function formatDuration(start, end) {
  const seconds = Math.floor((end - start) / 1000);
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const remaining = seconds % 60;

  return `${hours} giờ ${minutes} phút ${remaining} giây`;
}

export default function App() {
  const [location, setLocation] = useState(null);
  const [permission, setPermission] = useState('Đang kiểm tra...');
  const [tracking, setTracking] = useState(false);
  const [distance, setDistance] = useState(0);
  const [pointCount, setPointCount] = useState(0);
  const [history, setHistory] = useState([]);
  const [appStatus, setAppStatus] = useState(AppState.currentState);
  const [showEndConfirm, setShowEndConfirm] = useState(false);

  const watchRef = useRef(null);
  const trackingRef = useRef(false);
  const journeyRef = useRef(null);
  const lastLocationRef = useRef(null);
  const endingRef = useRef(false);

  // Đọc lịch sử đã lưu
  useEffect(() => {
    async function loadHistory() {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);

        if (saved) {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            setHistory(parsed);
          }
        }
      } catch (error) {
        console.log('Lỗi đọc lịch sử:', error);
      }
    }

    loadHistory();
  }, []);

  // Lấy vị trí hiện tại
  async function getCurrentLocation(showError = true) {
    try {
      const result = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.High,
      });

      const current = {
        latitude: result.coords.latitude,
        longitude: result.coords.longitude,
        accuracy: result.coords.accuracy,
        timestamp: result.timestamp || Date.now(),
      };

      setLocation(current);
      setPermission('Đã cấp quyền vị trí');

      return current;
    } catch (error) {
      console.log('Lỗi lấy vị trí:', error);

      if (showError) {
        Alert.alert(
          'Lỗi GPS',
          'Không thể lấy vị trí. Hãy kiểm tra GPS trên thiết bị.'
        );
      }

      return null;
    }
  }

  // Cập nhật tọa độ GPS
  function updateLocation(result) {
    const coords = result.coords;

    const current = {
      latitude: coords.latitude,
      longitude: coords.longitude,
      accuracy: coords.accuracy,
      timestamp: result.timestamp || Date.now(),
    };

    setLocation(current);

    if (!trackingRef.current || !journeyRef.current) {
      return;
    }

    const previous = lastLocationRef.current;
    let addedDistance = 0;

    if (previous) {
      const calculated = calculateDistance(
        previous.latitude,
        previous.longitude,
        current.latitude,
        current.longitude
      );

      if (
        Number.isFinite(calculated) &&
        calculated >= 0 &&
        calculated <= 1000
      ) {
        addedDistance = calculated;
      }
    }

    const updated = {
      ...journeyRef.current,
      distance: journeyRef.current.distance + addedDistance,
      points: journeyRef.current.points + 1,
      lastLocation: current,
    };

    journeyRef.current = updated;
    lastLocationRef.current = current;

    setDistance(updated.distance);
    setPointCount(updated.points);
  }

  // Dừng theo dõi GPS
  async function stopWatching() {
    const subscription = watchRef.current;
    watchRef.current = null;

    if (subscription) {
      subscription.remove();
    }
  }

  // Bắt đầu theo dõi GPS
  async function startWatching() {
    if (!trackingRef.current || watchRef.current) {
      return;
    }

    try {
      const subscription = await Location.watchPositionAsync(
        {
          accuracy: Location.Accuracy.High,
          timeInterval: 3000,
          distanceInterval: 3,
        },
        updateLocation
      );

      if (trackingRef.current) {
        watchRef.current = subscription;
      } else {
        subscription.remove();
      }
    } catch (error) {
      console.log('Lỗi theo dõi GPS:', error);
      Alert.alert(
        'Lỗi GPS',
        'Không thể tiếp tục theo dõi vị trí.'
      );
    }
  }

  // Kiểm tra quyền GPS
  useEffect(() => {
    async function checkPermission() {
      try {
        const result =
          await Location.getForegroundPermissionsAsync();

        if (result.granted) {
          setPermission('Đã cấp quyền vị trí');
          await getCurrentLocation(false);
        } else if (result.canAskAgain) {
          setPermission('Chưa cấp quyền vị trí');
        } else {
          setPermission('Quyền vị trí bị từ chối');
        }
      } catch (error) {
        setPermission('Không thể kiểm tra quyền GPS');
      }
    }

    checkPermission();
  }, []);

  // Bắt đầu hành trình
  async function startJourney() {
    if (trackingRef.current || endingRef.current) {
      return;
    }

    try {
      const result =
        await Location.requestForegroundPermissionsAsync();

      if (!result.granted) {
        setPermission('Quyền vị trí bị từ chối');

        Alert.alert(
          'Chưa có quyền GPS',
          'Ứng dụng cần quyền truy cập vị trí để ghi nhận hành trình.'
        );

        return;
      }

      setPermission('Đã cấp quyền vị trí');

      const current = await getCurrentLocation(false);

      if (!current) {
        Alert.alert(
          'Lỗi GPS',
          'Không thể lấy vị trí. Vui lòng thử lại.'
        );
        return;
      }

      const now = Date.now();

      const journey = {
        startTimestamp: now,
        startTime: formatTime(new Date(now)),
        startLocation: current,
        lastLocation: current,
        distance: 0,
        points: 1,
      };

      journeyRef.current = journey;
      lastLocationRef.current = current;

      setDistance(0);
      setPointCount(1);

      trackingRef.current = true;
      setTracking(true);

      await startWatching();

      Alert.alert(
        'Bắt đầu hành trình',
        'GPSApp đang ghi nhận vị trí của bạn!'
      );
    } catch (error) {
      console.log('Lỗi bắt đầu hành trình:', error);

      Alert.alert(
        'Lỗi',
        'Không thể bắt đầu hành trình. Vui lòng thử lại.'
      );
    }
  }

  // Hiển thị hộp thoại xác nhận kết thúc
  function endJourney() {
    if (!trackingRef.current || !journeyRef.current) {
      Alert.alert(
        'Thông báo',
        'Hiện không có hành trình đang chạy. Hãy bấm BẮT ĐẦU trước.'
      );
      return;
    }

    setShowEndConfirm(true);
  }

  // Thực hiện kết thúc và lưu hành trình
  async function confirmEndJourney() {
    if (endingRef.current) return;

    endingRef.current = true;
    setShowEndConfirm(false);

    try {
      const now = Date.now();
      const journey = journeyRef.current;

      if (!journey) {
        Alert.alert('Thông báo', 'Không tìm thấy hành trình.');
        return;
      }

      // Dừng GPS
      trackingRef.current = false;
      setTracking(false);

      await stopWatching();

      // Tạo bản ghi lịch sử
      const record = {
        id: String(now),
        startTime: journey.startTime,
        endTime: formatTime(new Date(now)),
        distance: journey.distance,
        points: journey.points,
        duration: formatDuration(
          journey.startTimestamp,
          now
        ),
        startLocation: journey.startLocation,
        endLocation: journey.lastLocation,
      };

      // Đọc lịch sử cũ
      const saved = await AsyncStorage.getItem(STORAGE_KEY);
      const oldHistory = saved ? JSON.parse(saved) : [];

      const updatedHistory = [
        record,
        ...(Array.isArray(oldHistory) ? oldHistory : []),
      ];

      // Lưu lịch sử vào bộ nhớ
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updatedHistory)
      );

      setHistory(updatedHistory);

      // Xóa hành trình hiện tại
      journeyRef.current = null;
      lastLocationRef.current = null;

      setDistance(0);
      setPointCount(0);

      Alert.alert(
        'Thành công',
        'Hành trình đã kết thúc và được lưu vào thiết bị!'
      );
    } catch (error) {
      console.log('Lỗi kết thúc hành trình:', error);

      Alert.alert(
        'Lỗi lưu hành trình',
        'Không thể lưu lịch sử. Vui lòng thử lại.'
      );
    } finally {
      endingRef.current = false;
    }
  }

  // Theo dõi trạng thái ứng dụng
  useEffect(() => {
    const subscription = AppState.addEventListener(
      'change',
      async nextState => {
        setAppStatus(nextState);

        if (nextState === 'active') {
          if (trackingRef.current) {
            await startWatching();
          }
        } else if (
          nextState === 'background' ||
          nextState === 'inactive'
        ) {
          await stopWatching();
        }
      }
    );

    return () => {
      subscription.remove();

      if (watchRef.current) {
        watchRef.current.remove();
        watchRef.current = null;
      }
    };
  }, []);

  // Sao chép thông tin hành trình
  async function copyJourney() {
    let text = '';

    if (trackingRef.current && journeyRef.current) {
      const journey = journeyRef.current;

      text =
        `NHẬT KÝ HÀNH TRÌNH GPS\n` +
        `Bắt đầu: ${journey.startTime}\n` +
        `Quãng đường: ${(journey.distance / 1000).toFixed(3)} km\n` +
        `Số điểm GPS: ${journey.points}\n` +
        `Vĩ độ: ${journey.lastLocation.latitude}\n` +
        `Kinh độ: ${journey.lastLocation.longitude}`;
    } else if (history.length > 0) {
      const item = history[0];

      text =
        `NHẬT KÝ HÀNH TRÌNH GPS\n` +
        `Bắt đầu: ${item.startTime}\n` +
        `Kết thúc: ${item.endTime}\n` +
        `Quãng đường: ${(item.distance / 1000).toFixed(3)} km\n` +
        `Thời gian: ${item.duration}\n` +
        `Số điểm GPS: ${item.points}`;
    } else {
      Alert.alert(
        'Thông báo',
        'Chưa có hành trình để sao chép.'
      );
      return;
    }

    try {
      await Clipboard.setStringAsync(text);

      Alert.alert(
        'Đã sao chép',
        'Thông tin hành trình đã được sao chép thành công!'
      );
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể sao chép thông tin.');
    }
  }

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#166534"
        barStyle="light-content"
      />

      {/* Hộp thoại xác nhận kết thúc */}
      <Modal
        visible={showEndConfirm}
        transparent
        animationType="fade"
        onRequestClose={() => setShowEndConfirm(false)}
      >
        <View style={styles.modalOverlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalIcon}>🧭</Text>

            <Text style={styles.modalTitle}>
              Kết thúc hành trình?
            </Text>

            <Text style={styles.modalMessage}>
              Bạn có chắc chắn muốn kết thúc hành trình hiện tại?
              Dữ liệu sẽ được lưu vào lịch sử.
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setShowEndConfirm(false)}
              >
                <Text style={styles.cancelText}>HỦY</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.confirmButton}
                onPress={confirmEndJourney}
              >
                <Text style={styles.confirmText}>KẾT THÚC</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>

      <View style={styles.header}>
        <Text style={styles.headerIcon}>🧭</Text>
        <Text style={styles.headerTitle}>GPS JOURNEY</Text>
        <Text style={styles.headerSubtitle}>
          NHẬT KÝ HÀNH TRÌNH CỦA BẠN
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.scrollContent}
      >
        <View style={styles.statusBox}>
          <View>
            <Text style={styles.statusTitle}>
              Trạng thái hành trình
            </Text>

            <Text style={styles.statusText}>
              {tracking
                ? 'Đang ghi nhận vị trí...'
                : 'Chưa bắt đầu'}
            </Text>
          </View>

          <View
            style={[
              styles.statusDot,
              {
                backgroundColor: tracking
                  ? '#22C55E'
                  : '#94A3B8',
              },
            ]}
          />
        </View>

        <Text style={styles.sectionTitle}>
          📍 VỊ TRÍ HIỆN TẠI
        </Text>

        <InfoCard
          icon="🌐"
          title="Vĩ độ (Latitude)"
          value={location ? location.latitude.toFixed(6) : 'Chưa có dữ liệu'}
          color="#2563EB"
        />

        <InfoCard
          icon="🌐"
          title="Kinh độ (Longitude)"
          value={location ? location.longitude.toFixed(6) : 'Chưa có dữ liệu'}
          color="#16A34A"
        />

        <InfoCard
          icon="🎯"
          title="Độ chính xác"
          value={
            location && location.accuracy != null
              ? `${location.accuracy.toFixed(1)} mét`
              : 'Chưa có dữ liệu'
          }
          color="#F59E0B"
        />

        <InfoCard
          icon="🕒"
          title="Thời gian ghi nhận"
          value={
            location
              ? formatTime(new Date(location.timestamp))
              : 'Chưa có dữ liệu'
          }
          color="#8B5CF6"
        />

        <InfoCard
          icon="🔐"
          title="Quyền truy cập vị trí"
          value={permission}
          color="#0D9488"
        />

        <InfoCard
          icon="📱"
          title="Trạng thái ứng dụng"
          value={
            appStatus === 'active'
              ? 'Foreground - Đang hoạt động'
              : appStatus === 'background'
                ? 'Background - Chạy nền'
                : 'Inactive - Không hoạt động'
          }
          color="#8B5CF6"
        />

        <Text style={styles.sectionTitle}>
          🚶 HÀNH TRÌNH GPS
        </Text>

        <View style={styles.distanceBox}>
          <Text style={styles.distanceLabel}>
            TỔNG QUÃNG ĐƯỜNG
          </Text>

          <Text style={styles.distanceValue}>
            {(distance / 1000).toFixed(3)}
          </Text>

          <Text style={styles.distanceUnit}>KILOMET</Text>

          <View style={styles.statsRow}>
            <View style={styles.stat}>
              <Text style={styles.statValue}>{pointCount}</Text>
              <Text style={styles.statLabel}>Điểm GPS</Text>
            </View>

            <View style={styles.stat}>
              <Text style={styles.statValue}>{history.length}</Text>
              <Text style={styles.statLabel}>Hành trình đã lưu</Text>
            </View>
          </View>
        </View>

        <View style={styles.buttonRow}>
          <TouchableOpacity
            style={[
              styles.button,
              styles.startButton,
              tracking && styles.disabledButton,
            ]}
            onPress={startJourney}
            disabled={tracking}
          >
            <Text style={styles.buttonText}>▶ BẮT ĐẦU</Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={[
              styles.button,
              styles.endButton,
              !tracking && styles.disabledButton,
            ]}
            onPress={endJourney}
            activeOpacity={0.7}
          >
            <Text style={styles.buttonText}>■ KẾT THÚC</Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          style={styles.copyButton}
          onPress={copyJourney}
        >
          <Text style={styles.copyButtonText}>
            📋 SAO CHÉP THÔNG TIN HÀNH TRÌNH
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.refreshButton}
          onPress={() => getCurrentLocation(true)}
        >
          <Text style={styles.refreshText}>
            🔄 CẬP NHẬT VỊ TRÍ HIỆN TẠI
          </Text>
        </TouchableOpacity>

        <Text style={styles.sectionTitle}>
          📚 LỊCH SỬ HÀNH TRÌNH
        </Text>

        {history.length === 0 ? (
          <View style={styles.emptyBox}>
            <Text style={styles.emptyIcon}>🗺️</Text>
            <Text style={styles.emptyText}>
              Chưa có hành trình nào được lưu.
            </Text>
            <Text style={styles.emptySubText}>
              Hãy bắt đầu một hành trình mới!
            </Text>
          </View>
        ) : (
          history.map((item, index) => (
            <HistoryItem
              key={item.id}
              item={item}
              index={index}
            />
          ))
        )}

        <View style={styles.footer}>
          <Text style={styles.footerText}>
            GPSApp - Nguyễn Anh Quân
          </Text>
          <Text style={styles.footerSubText}>
            Bài 7 - Sử dụng các API
          </Text>
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  header: {
    backgroundColor: '#166534',
    paddingTop: 45,
    paddingBottom: 25,
    alignItems: 'center',
  },
  headerIcon: {
    fontSize: 35,
    marginBottom: 5,
  },
  headerTitle: {
    color: '#FFFFFF',
    fontSize: 24,
    fontWeight: 'bold',
  },
  headerSubtitle: {
    color: '#DCFCE7',
    fontSize: 11,
    marginTop: 5,
    letterSpacing: 2,
  },
  scrollContent: {
    padding: 16,
    paddingBottom: 35,
  },
  statusBox: {
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 22,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  statusTitle: {
    fontSize: 12,
    color: '#64748B',
  },
  statusText: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#166534',
    marginTop: 5,
  },
  statusDot: {
    width: 13,
    height: 13,
    borderRadius: 10,
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#166534',
    marginBottom: 13,
    marginTop: 8,
  },
  distanceBox: {
    backgroundColor: '#166534',
    borderRadius: 18,
    padding: 22,
    alignItems: 'center',
    marginBottom: 18,
  },
  distanceLabel: {
    color: '#BBF7D0',
    fontSize: 12,
    fontWeight: 'bold',
  },
  distanceValue: {
    fontSize: 45,
    color: '#FFFFFF',
    fontWeight: 'bold',
    marginTop: 10,
  },
  distanceUnit: {
    color: '#BBF7D0',
    fontSize: 12,
  },
  statsRow: {
    flexDirection: 'row',
    width: '100%',
    marginTop: 22,
    borderTopWidth: 1,
    borderTopColor: '#4D8A60',
    paddingTop: 18,
  },
  stat: {
    flex: 1,
    alignItems: 'center',
  },
  statValue: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 20,
  },
  statLabel: {
    color: '#DCFCE7',
    fontSize: 11,
    marginTop: 5,
  },
  buttonRow: {
    flexDirection: 'row',
    gap: 12,
    marginBottom: 12,
  },
  button: {
    flex: 1,
    paddingVertical: 16,
    borderRadius: 12,
    alignItems: 'center',
  },
  startButton: {
    backgroundColor: '#16A34A',
  },
  endButton: {
    backgroundColor: '#DC2626',
  },
  disabledButton: {
    backgroundColor: '#94A3B8',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 13,
  },
  copyButton: {
    backgroundColor: '#2563EB',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 12,
  },
  copyButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 12,
  },
  refreshButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#16A34A',
    padding: 15,
    borderRadius: 12,
    alignItems: 'center',
    marginBottom: 22,
  },
  refreshText: {
    color: '#166534',
    fontWeight: 'bold',
    fontSize: 12,
  },
  emptyBox: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    alignItems: 'center',
    borderRadius: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  emptyIcon: {
    fontSize: 35,
    marginBottom: 10,
  },
  emptyText: {
    fontSize: 14,
    color: '#475569',
    fontWeight: 'bold',
  },
  emptySubText: {
    fontSize: 12,
    color: '#94A3B8',
    marginTop: 7,
  },
  footer: {
    alignItems: 'center',
    marginTop: 25,
  },
  footerText: {
    fontSize: 13,
    color: '#166534',
    fontWeight: 'bold',
  },
  footerSubText: {
    color: '#94A3B8',
    fontSize: 11,
    marginTop: 5,
  },
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },
  modalBox: {
    width: '100%',
    maxWidth: 360,
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 22,
    alignItems: 'center',
  },
  modalIcon: {
    fontSize: 40,
    marginBottom: 10,
  },
  modalTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#166534',
    marginBottom: 10,
  },
  modalMessage: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: 22,
  },
  modalButtons: {
    flexDirection: 'row',
    width: '100%',
    gap: 12,
  },
  cancelButton: {
    flex: 1,
    padding: 14,
    borderRadius: 10,
    backgroundColor: '#E2E8F0',
    alignItems: 'center',
  },
  cancelText: {
    color: '#475569',
    fontWeight: 'bold',
  },
  confirmButton: {
    flex: 1,
    padding: 14,
    borderRadius: 10,
    backgroundColor: '#DC2626',
    alignItems: 'center',
  },
  confirmText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
