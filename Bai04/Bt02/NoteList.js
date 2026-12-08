
import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';

export default function NoteList({ notes, onEdit, onDelete }) {
  const confirmDelete = id => {
    Alert.alert(
      'Xóa ghi chú',
      'Bạn có chắc chắn muốn xóa?',
      [
        { text: 'Hủy', style: 'cancel' },
        {
          text: 'Xóa',
          style: 'destructive',
          onPress: () => onDelete(id)
        }
      ]
    );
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
        Cập nhật: {new Date(item.updatedAt).toLocaleString('vi-VN')}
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
          onPress={() => confirmDelete(item.id)}
        >
          <Text style={styles.buttonText}>Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Danh sách ghi chú</Text>

      <FlatList
        data={notes}
        keyExtractor={item => item.id}
        renderItem={renderItem}
        ListEmptyComponent={
          <Text style={styles.empty}>Chưa có ghi chú nào.</Text>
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
    marginBottom: 10
  },
  note: {
    borderWidth: 1,
    borderColor: '#dddddd',
    borderRadius: 8,
    padding: 12,
    marginBottom: 10
  },
  title: {
    fontSize: 17,
    fontWeight: 'bold'
  },
  content: {
    fontSize: 14,
    marginTop: 6,
    color: '#444444'
  },
  category: {
    fontSize: 13,
    marginTop: 8
  },
  date: {
    fontSize: 12,
    marginTop: 4,
    color: '#888888'
  },
  actions: {
    flexDirection: 'row',
    gap: 8,
    marginTop: 10
  },
  editButton: {
    backgroundColor: '#555555',
    padding: 8,
    borderRadius: 5,
    minWidth: 65,
    alignItems: 'center'
  },
  deleteButton: {
    backgroundColor: '#333333',
    padding: 8,
    borderRadius: 5,
    minWidth: 65,
    alignItems: 'center'
  },
  buttonText: {
    color: '#ffffff'
  },
  empty: {
    textAlign: 'center',
    padding: 20,
    color: '#777777'
  }
});
