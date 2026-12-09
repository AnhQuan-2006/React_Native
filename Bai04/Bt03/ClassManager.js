
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';

export default function ClassManager({
  classes,
  onAdd,
  onEdit,
  onDelete
}) {
  const [name, setName] = useState('');
  const [editing, setEditing] = useState(null);

  const save = async () => {
    if (!name.trim()) {
      return Alert.alert(
        'Thông báo',
        'Vui lòng nhập tên lớp.'
      );
    }

    try {
      if (editing) {
        await onEdit(editing.id, name);
      } else {
        await onAdd(name);
      }

      setName('');
      setEditing(null);
    } catch (error) {
      Alert.alert(
        'Lỗi',
        'Tên lớp đã tồn tại hoặc dữ liệu không hợp lệ.'
      );
    }
  };

  return (
    <View>
      <Text style={styles.heading}>
        Quản lý lớp học
      </Text>

      <TextInput
        style={styles.input}
        value={name}
        onChangeText={setName}
        placeholder="Nhập tên lớp học"
      />

      <TouchableOpacity
        style={styles.add}
        onPress={save}
      >
        <Text style={styles.addText}>
          {editing ? 'Cập nhật lớp' : 'Thêm lớp học'}
        </Text>
      </TouchableOpacity>

      {editing && (
        <TouchableOpacity
          onPress={() => {
            setEditing(null);
            setName('');
          }}
        >
          <Text style={styles.cancel}>
            Hủy chỉnh sửa
          </Text>
        </TouchableOpacity>
      )}

      {classes.map(c => (
        <View style={styles.row} key={c.id}>
          <Text style={styles.className}>
            {c.name}
          </Text>

          <View style={{ flexDirection: 'row', gap: 7 }}>
            <TouchableOpacity
              style={styles.edit}
              onPress={() => {
                setEditing(c);
                setName(c.name);
              }}
            >
              <Text style={styles.btnText}>Sửa</Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={styles.delete}
              onPress={() => onDelete(c)}
            >
              <Text style={styles.btnText}>Xóa</Text>
            </TouchableOpacity>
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

  input: {
    borderWidth: 1,
    borderColor: '#D7E0EA',
    borderRadius: 8,
    padding: 11,
    backgroundColor: '#fff'
  },

  add: {
    backgroundColor: '#087E62',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 9,
    marginBottom: 12
  },

  addText: {
    color: '#fff',
    fontWeight: 'bold'
  },

  cancel: {
    color: '#D94B4B',
    marginBottom: 10
  },

  row: {
    backgroundColor: '#fff',
    borderRadius: 10,
    padding: 13,
    marginBottom: 9,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between'
  },

  className: {
    color: '#17324D',
    fontWeight: 'bold',
    flex: 1
  },

  edit: {
    backgroundColor: '#2878C8',
    padding: 8,
    borderRadius: 7
  },

  delete: {
    backgroundColor: '#D94B4B',
    padding: 8,
    borderRadius: 7
  },

  btnText: {
    color: '#fff',
    fontSize: 12,
    fontWeight: 'bold'
  }
});
