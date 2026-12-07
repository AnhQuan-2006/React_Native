
import React from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Keyboard,
} from 'react-native';

export default function NoteEditor({
  title,
  setTitle,
  content,
  setContent,
  category,
  setCategory,
  onSave,
  onPaste,
  onCopy,
  isEditing,
}) {
  const categories = [
    'Cá nhân',
    'Học tập',
    'Công việc',
  ];

  return (
    <View style={styles.container}>
      <Text style={styles.label}>Tiêu đề ghi chú</Text>

      <TextInput
        style={styles.titleInput}
        placeholder="Nhập tiêu đề..."
        value={title}
        onChangeText={setTitle}
        returnKeyType="next"
      />

      <Text style={styles.label}>Nội dung ghi chú</Text>

      <TextInput
        style={styles.contentInput}
        placeholder="Viết nội dung ghi chú tại đây..."
        value={content}
        onChangeText={setContent}
        multiline
        textAlignVertical="top"
      />

      <Text style={styles.label}>Phân loại ghi chú</Text>

      <View style={styles.categories}>
        {categories.map((item) => (
          <TouchableOpacity
            key={item}
            style={[
              styles.category,
              category === item && styles.selected,
            ]}
            onPress={() => setCategory(item)}
          >
            <Text
              style={[
                styles.categoryText,
                category === item && styles.selectedText,
              ]}
            >
              {item}
            </Text>
          </TouchableOpacity>
        ))}
      </View>

      <View style={styles.clipboard}>
        <TouchableOpacity
          style={styles.clipButton}
          onPress={onPaste}
        >
          <Text style={styles.clipText}>
            📋 Dán nội dung
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.clipButton}
          onPress={onCopy}
        >
          <Text style={styles.clipText}>
            📄 Sao chép
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        style={styles.saveButton}
        onPress={() => {
          Keyboard.dismiss();
          onSave();
        }}
      >
        <Text style={styles.saveText}>
          {isEditing ? 'CẬP NHẬT GHI CHÚ' : 'LƯU GHI CHÚ'}
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
  },
  label: {
    fontWeight: 'bold',
    color: '#514633',
    marginBottom: 9,
    marginTop: 15,
  },
  titleInput: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#EDE1C9',
    color: '#463D2F',
  },
  contentInput: {
    height: 180,
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 14,
    borderWidth: 1,
    borderColor: '#EDE1C9',
    color: '#463D2F',
  },
  categories: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
  },
  category: {
    padding: 10,
    borderRadius: 10,
    backgroundColor: '#F2EBDD',
  },
  selected: {
    backgroundColor: '#E6A43B',
  },
  categoryText: {
    color: '#77664A',
  },
  selectedText: {
    color: '#FFFFFF',
  },
  clipboard: {
    flexDirection: 'row',
    gap: 10,
    marginTop: 20,
  },
  clipButton: {
    backgroundColor: '#F1E8D6',
    padding: 12,
    borderRadius: 10,
  },
  clipText: {
    color: '#695738',
  },
  saveButton: {
    backgroundColor: '#E5A13A',
    padding: 16,
    alignItems: 'center',
    borderRadius: 12,
    marginTop: 25,
    marginBottom: 25,
  },
  saveText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
