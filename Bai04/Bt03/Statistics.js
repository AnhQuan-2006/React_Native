
import React from 'react';
import {
  View,
  Text,
  StyleSheet
} from 'react-native';

export default function Statistics({ data }) {
  const total = data.reduce(
    (sum, item) => sum + Number(item.student_count || 0),
    0
  );

  return (
    <View>
      <Text style={styles.heading}>
        Thống kê theo lớp
      </Text>

      <View style={styles.totalCard}>
        <Text style={styles.totalLabel}>
          Tổng số sinh viên
        </Text>

        <Text style={styles.total}>
          {total}
        </Text>
      </View>

      {data.map(item => (
        <View style={styles.card} key={item.id}>
          <Text style={styles.className}>
            {item.name}
          </Text>

          <View style={styles.row}>
            <Text style={styles.label}>
              Số sinh viên
            </Text>

            <Text style={styles.value}>
              {item.student_count}
            </Text>
          </View>

          <View style={styles.row}>
            <Text style={styles.label}>
              Điểm trung bình
            </Text>

            <Text style={styles.average}>
              {item.average_score == null
                ? 'Chưa có'
                : Number(item.average_score).toFixed(2)}
            </Text>
          </View>
        </View>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#17324D',
    marginBottom: 12
  },

  totalCard: {
    backgroundColor: '#2878C8',
    borderRadius: 12,
    padding: 18,
    marginBottom: 12
  },

  totalLabel: {
    color: '#EAF4FF'
  },

  total: {
    color: '#fff',
    fontSize: 32,
    fontWeight: 'bold',
    marginTop: 4
  },

  card: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 11,
    marginBottom: 10
  },

  className: {
    color: '#17324D',
    fontWeight: 'bold',
    fontSize: 16,
    marginBottom: 10
  },

  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 5
  },

  label: {
    color: '#64748B'
  },

  value: {
    color: '#2878C8',
    fontWeight: 'bold'
  },

  average: {
    color: '#087E62',
    fontWeight: 'bold'
  }
});
