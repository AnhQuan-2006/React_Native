
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function HistoryItem({ item, index }) {
  return (
    <View style={styles.card}>
      <View style={styles.header}>
        <Text style={styles.name}>
          🧭 Hành trình {index + 1}
        </Text>

        <Text style={styles.distance}>
          {(item.distance / 1000).toFixed(3)} km
        </Text>
      </View>

      <Text style={styles.info}>
        📅 Bắt đầu: {item.startTime}
      </Text>

      <Text style={styles.info}>
        🏁 Kết thúc: {item.endTime}
      </Text>

      <Text style={styles.info}>
        📍 Số điểm GPS: {item.points}
      </Text>

      <Text style={styles.info}>
        ⏱ Thời gian: {item.duration}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    padding: 15,
    borderRadius: 14,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 12,
  },
  name: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#1E293B',
  },
  distance: {
    color: '#16A34A',
    fontWeight: 'bold',
  },
  info: {
    fontSize: 13,
    color: '#64748B',
    marginTop: 6,
  },
});
