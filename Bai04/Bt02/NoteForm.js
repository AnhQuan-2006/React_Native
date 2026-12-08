
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet
} from 'react-native';

const categories = ['Học tập', 'Công việc', 'Cá nhân'];

export default function NoteForm({ onSave, editingNote, onCancel }) {
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Học tập');

  useEffect(() => {
    if (editingNote) {
      setTitle(editingNote.title);
      setContent(editingNote.content);
      setCategory(editingNote.category);
    } else {
      setTitle('');
      setContent('');
      setCategory('Học tập');
    }
  }, [editingNote]);

  const handleSave = () => {
    if (!title.trim() || !content.trim()) {
      alert('Vui lòng nhập tiêu đề và nội dung!');
      return;
    }

    onSave({
      id: editingNote ? editingNote.id : Date.now().toString(),
      title: title.trim(),
      content: content.trim(),
      category,
      updatedAt: new Date().toISOString()
    });

    setTitle('');
    setContent('');
    setCategory('Học tập');
  };

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>
        {editingNote ? 'Sửa ghi chú' : 'Thêm ghi chú'}
      </Text>

      <TextInput
        style={styles.input}
        placeholder="Nhập tiêu đề"
        value={title}
        onChangeText={setTitle}
      />

      <TextInput
        style={[styles.input, styles.content]}
        placeholder="Nhập nội dung"
        value={content}
        onChangeText={setContent}
        multiline
      />

      <Text style={styles.label}>Danh mục:</Text>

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
            <Text style={[
              styles.categoryText,
              category === item && styles.selectedText
            ]}>
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.buttons}>
        <TouchableOpacity style={styles.saveButton} onPress={handleSave}>
          <Text style={styles.buttonText}>
            {editingNote ? 'Cập nhật' : 'Thêm ghi chú'}
          </Text>
        </TouchableOpacity>

        {editingNote && (
          <TouchableOpacity style={styles.cancelButton} onPress={onCancel}>
            <Text style={styles.buttonText}>Hủy</Text>
          </TouchableOpacity>
        )}
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#dddddd',
    borderRadius: 8,
    marginBottom: 15
  },
  heading: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 10
  },
  input: {
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 6,
    padding: 10,
    marginBottom: 10
  },
  content: {
    height: 75,
    textAlignVertical: 'top'
  },
  label: {
    fontWeight: 'bold',
    marginBottom: 8
  },
  categories: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 12
  },
  category: {
    borderWidth: 1,
    borderColor: '#cccccc',
    borderRadius: 5,
    padding: 8
  },
  selected: {
    backgroundColor: '#333333'
  },
  categoryText: {
    color: '#333333'
  },
  selectedText: {
    color: '#ffffff'
  },
  buttons: {
    flexDirection: 'row',
    gap: 8
  },
  saveButton: {
    flex: 1,
    backgroundColor: '#333333',
    padding: 12,
    borderRadius: 6,
    alignItems: 'center'
  },
  cancelButton: {
    backgroundColor: '#777777',
    padding: 12,
    borderRadius: 6
  },
  buttonText: {
    color: '#ffffff',
    fontWeight: 'bold'
  }
});
