
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert
} from 'react-native';

const categories = ['Học tập', 'Công việc', 'Cá nhân'];

export default function NoteForm({
  onSave,
  editingNote,
  onCancel
}) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Học tập');

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title || '');
      setContent(editingNote.content || '');
      setCategory(editingNote.category || 'Học tập');
    } else {
      setTitle('');
      setContent('');
      setCategory('Học tập');
    }
  }, [editingNote]);

  const handleSave = () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert(
        'Thiếu thông tin',
        'Vui lòng nhập tiêu đề và nội dung!'
      );
      return;
    }

    const note = {
      id: editingNote
        ? editingNote.id
        : Date.now().toString(),
      title: title.trim(),
      content: content.trim(),
      category,
      updatedAt: new Date().toISOString()
    };

    onSave(note);

    if (!editingNote) {
      setTitle('');
      setContent('');
      setCategory('Học tập');
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        {editingNote ? 'Sửa ghi chú' : 'Thêm ghi chú'}
      </Text>

      <Text style={styles.label}>Tiêu đề</Text>
      <TextInput
        style={styles.input}
        placeholder="Nhập tiêu đề"
        value={title}
        onChangeText={setTitle}
      />

      <Text style={styles.label}>Nội dung</Text>
      <TextInput
        style={[styles.input, styles.content]}
        placeholder="Nhập nội dung ghi chú"
        value={content}
        onChangeText={setContent}
        multiline
      />

      <Text style={styles.label}>Danh mục</Text>

      <View style={styles.categories}>
        {categories.map(item => (
          <TouchableOpacity
            key={item}
            style={[
              styles.category,
              category === item && styles.selected
            ]}
            onPress={() => setCategory(item)}
          >
            <Text
              style={[
                styles.categoryText,
                category === item && styles.selectedText
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity
          style={styles.saveButton}
          onPress={handleSave}
        >
          <Text style={styles.buttonText}>
            {editingNote ? 'Cập nhật' : 'Thêm ghi chú'}
          </Text>
        </TouchableOpacity>

        {editingNote && (
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={onCancel}
          >
            <Text style={styles.buttonText}>Hủy</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 8,
    marginBottom: 15
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 12,
    color: '#333333'
  },
  label: {
    fontWeight: 'bold',
    color: '#444444',
    marginBottom: 6
  },
  input: {
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 6,
    padding: 10,
    marginBottom: 12,
    backgroundColor: '#FFFFFF'
  },
  content: {
    height: 90,
    textAlignVertical: 'top'
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 14
  },
  category: {
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 6,
    padding: 9
  },
  selected: {
    backgroundColor: '#E58B45',
    borderColor: '#E58B45'
  },
  categoryText: {
    color: '#333333'
  },
  selectedText: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  },
  buttons: {
    flexDirection: 'row',
    gap: 8
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#E58B45',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center'
  },
  cancelButton: {
    backgroundColor: '#777777',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center'
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold'
  }
});
