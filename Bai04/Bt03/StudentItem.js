
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

export default function StudentItem({
  student,
  onEdit,
  onDelete
}) {
  return (
    <View style={styles.card}>
      <View style={{ flex: 1 }}>
        <Text style={styles.name}>
          {student.fullname}
        </Text>

        <Text style={styles.info}>
          Mã: {student.code}
        </Text>

        <Text style={styles.info}>
          Lớp: {student.class_name}
        </Text>

        <Text style={styles.info}>
          Email: {student.email}
        </Text>

        <Text style={styles.info}>
          Điện thoại: {student.phone}
        </Text>

        <Text style={styles.score}>
          Điểm: {Number(student.score).toFixed(1)}
        </Text>
      </View>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.edit}
          onPress={onEdit}
        >
          <Text style={styles.actionText}>Sửa</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.delete}
          onPress={onDelete}
        >
          <Text style={styles.actionText}>Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#fff',
    padding: 14,
    borderRadius: 12,
    marginBottom: 10,
    flexDirection: 'row',
    elevation: 2
  },

  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#17324D',
    marginBottom: 5
  },

  info: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 3
  },

  score: {
    color: '#087E62',
    fontWeight: 'bold',
    marginTop: 6
  },

  actions: {
    justifyContent: 'center',
    gap: 8,
    marginLeft: 8
  },

  edit: {
    backgroundColor: '#2878C8',
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 7
  },

  delete: {
    backgroundColor: '#D94B4B',
    paddingVertical: 7,
    paddingHorizontal: 12,
    borderRadius: 7
  },

  actionText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 12
  }
});
