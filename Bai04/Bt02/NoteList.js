
import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform
} from 'react-native';

export default function NoteList({ notes, onEdit, onDelete }) {

  const confirmDelete = (item) => {
    if (Platform.OS === 'web') {
      const result = window.confirm(
        `Bạn có chắc chắn muốn xóa ghi chú "${item.title}" không?`
      );

      if (result) {
        onDelete(item.id);
      }
    } else {
      Alert.alert(
        'Xác nhận xóa',
        `Bạn có chắc chắn muốn xóa ghi chú "${item.title}" không?`,
        [
          {
            text: 'Hủy',
            style: 'cancel'
          },
          {
            text: 'Xóa',
            style: 'destructive',
            onPress: () => onDelete(item.id)
          }
        ],
        { cancelable: true }
      );
    }
  };

  const renderItem = ({ item }) => (
    <View style={styles.note}>
      <Text style={styles.title}>{item.title}</Text>

      <Text style={styles.content}>{item.content}</Text>

      <Text style={styles.category}>
        Danh mục: {item.category}
      </Text>

      <Text style={styles.date}>
        Mã: {item.id}
      </Text>

      <Text style={styles.date}>
        Cập nhật: {
          item.updatedAt
            ? new Date(item.updatedAt).toLocaleString('vi-VN')
            : 'Chưa có thông tin'
        }
      </Text>

      <View style={styles.actions}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => onEdit(item)}
        >
          <Text style={styles.buttonText}>Sửa</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => confirmDelete(item)}
        >
          <Text style={styles.buttonText}>Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>DANH SÁCH GHI CHÚ</Text>

      <FlatList
        data={notes}
        keyExtractor={item => String(item.id)}
        renderItem={renderItem}
        scrollEnabled={false}
        ListEmptyComponent={
          <Text style={styles.empty}>
            Chưa có ghi chú nào.
          </Text>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10,
    color: '#333333'
  },
  note: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 10,
    padding: 13,
    marginBottom: 10
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333333'
  },
  content: {
    fontSize: 14,
    marginTop: 6,
    color: '#444444'
  },
  category: {
    fontSize: 13,
    marginTop: 8,
    color: '#555555'
  },
  date: {
    fontSize: 12,
    marginTop: 4,
    color: '#888888'
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 12
  },
  editButton: {
    backgroundColor: '#E58B45',
    padding: 9,
    borderRadius: 6,
    minWidth: 65,
    alignItems: 'center'
  },
  deleteButton: {
    backgroundColor: '#D9534F',
    padding: 9,
    borderRadius: 6,
    minWidth: 65,
    alignItems: 'center'
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  },
  empty: {
    textAlign: 'center',
    padding: 20,
    color: '#777777'
  }
});
