import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ScrollView,
  Alert,
} from 'react-native';

import {
  loadNotes,
  saveNotes,
  backupNotes,
  restoreNotes,
} from './components/Storage';

const categories = ['Học tập', 'Công việc', 'Cá nhân'];

export default function App() {
  const [notes, setNotes] = useState([]);
  const [title, setTitle] = useState('');
  const [content, setContent] = useState('');
  const [category, setCategory] = useState('Học tập');
  const [search, setSearch] = useState('');
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    const data = await loadNotes();
    setNotes(data);
  };

  const saveData = async (data) => {
    setNotes(data);
    const result = await saveNotes(data);

    if (!result) {
      Alert.alert('Lỗi', 'Không thể lưu dữ liệu!');
    }
  };

  const clearForm = () => {
    setTitle('');
    setContent('');
    setCategory('Học tập');
    setEditId(null);
  };

  const addNote = async () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert('Thông báo', 'Vui lòng nhập tiêu đề và nội dung!');
      return;
    }

    let updated;

    if (editId !== null) {
      updated = notes.map(item =>
        item.id === editId
          ? {
              ...item,
              title: title.trim(),
              content: content.trim(),
              category,
              updatedAt: new Date().toLocaleString('vi-VN'),
            }
          : item
      );
    } else {
      const newNote = {
        id: Date.now().toString(),
        title: title.trim(),
        content: content.trim(),
        category,
        updatedAt: new Date().toLocaleString('vi-VN'),
      };

      updated = [newNote, ...notes];
    }

    await saveData(updated);
    clearForm();
  };

  const editNote = (note) => {
    setTitle(note.title);
    setContent(note.content);
    setCategory(note.category);
    setEditId(note.id);
  };

  // XÓA GHI CHÚ
  const deleteNote = async (id) => {
    const updated = notes.filter(
      item => String(item.id) !== String(id)
    );

    setNotes(updated);

    const result = await saveNotes(updated);

    if (!result) {
      setNotes(notes);
      Alert.alert('Lỗi', 'Không thể xóa ghi chú!');
    } else if (editId === id) {
      clearForm();
    }
  };

  const handleBackup = async () => {
    const result = await backupNotes(notes);

    Alert.alert(
      result ? 'Thành công' : 'Thất bại',
      result ? 'Đã sao lưu ghi chú!' : 'Không thể sao lưu!'
    );
  };

  const handleRestore = async () => {
    const data = await restoreNotes();

    if (data === null) {
      Alert.alert('Thông báo', 'Chưa có dữ liệu sao lưu!');
      return;
    }

    setNotes(data);
    clearForm();
    Alert.alert('Thành công', 'Đã khôi phục ghi chú!');
  };
const filteredNotes = notes.filter(note => {
    const keyword = search.toLowerCase();

    return (
      note.title.toLowerCase().includes(keyword) ||
      note.content.toLowerCase().includes(keyword) ||
      note.category.toLowerCase().includes(keyword)
    );
  });

  const renderNote = ({ item }) => (
    <View style={styles.noteCard}>
      <View style={styles.noteTop}>
        <Text style={styles.noteTitle}>{item.title}</Text>
        <Text style={styles.category}>{item.category}</Text>
      </View>

      <Text style={styles.noteContent}>{item.content}</Text>

      <Text style={styles.noteDate}>
        Cập nhật: {item.updatedAt}
      </Text>

      <View style={styles.noteActions}>
        <TouchableOpacity
          style={styles.editButton}
          onPress={() => editNote(item)}
        >
          <Text style={styles.actionText}>Sửa</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.deleteButton}
          onPress={() => deleteNote(item.id)}
        >
          <Text style={styles.actionText}>Xóa</Text>
        </TouchableOpacity>
      </View>
    </View>
  );

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.contentContainer}
      keyboardShouldPersistTaps="handled"
    >
      <View style={styles.header}>
        <Text style={styles.headerTitle}>MY NOTEBOOK</Text>
        <Text style={styles.headerSubtitle}>
          Sổ tay cá nhân của bạn
        </Text>
      </View>

      <View style={styles.statsCard}>
        <Text style={styles.statsNumber}>{notes.length}</Text>
        <Text style={styles.statsLabel}>Tổng số ghi chú</Text>

        <View style={styles.statsLine}>
          {categories.map(cat => (
            <View style={styles.statsItem} key={cat}>
              <Text style={styles.statsCount}>
                {notes.filter(n => n.category === cat).length}
              </Text>
              <Text style={styles.statsCategory}>{cat}</Text>
            </View>
          ))}
        </View>
      </View>

      <Text style={styles.sectionTitle}>
        {editId !== null ? 'CHỈNH SỬA GHI CHÚ' : 'TẠO GHI CHÚ MỚI'}
      </Text>

      <View style={styles.form}>
        <Text style={styles.label}>Tiêu đề</Text>

        <TextInput
          style={styles.input}
          placeholder="Nhập tiêu đề ghi chú..."
          value={title}
          onChangeText={setTitle}
        />

        <Text style={styles.label}>Nội dung</Text>

        <TextInput
          style={[styles.input, styles.contentInput]}
          placeholder="Nhập nội dung ghi chú..."
          value={content}
          onChangeText={setContent}
          multiline
          textAlignVertical="top"
        />

        <Text style={styles.label}>Danh mục</Text>

        <View style={styles.categoryRow}>
          {categories.map(cat => (
            <TouchableOpacity
              key={cat}
              style={[
styles.categoryButton,
                category === cat && styles.categorySelected,
              ]}
              onPress={() => setCategory(cat)}
            >
              <Text
                style={[
                  styles.categoryButtonText,
                  category === cat && styles.categorySelectedText,
                ]}
              >
                {cat}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <TouchableOpacity
          style={styles.mainButton}
          onPress={addNote}
        >
          <Text style={styles.mainButtonText}>
            {editId !== null ? 'LƯU THAY ĐỔI' : '+ THÊM GHI CHÚ'}
          </Text>
        </TouchableOpacity>

        {editId !== null && (
          <TouchableOpacity
            style={styles.cancelButton}
            onPress={clearForm}
          >
            <Text style={styles.cancelText}>Hủy chỉnh sửa</Text>
          </TouchableOpacity>
        )}
      </View>

      <Text style={styles.sectionTitle}>DANH SÁCH GHI CHÚ</Text>

      <TextInput
        style={styles.searchInput}
        placeholder="Tìm kiếm ghi chú..."
        value={search}
        onChangeText={setSearch}
      />

      <FlatList
        data={filteredNotes}
        renderItem={renderNote}
        keyExtractor={item => String(item.id)}
        scrollEnabled={false}
        ListEmptyComponent={
          <Text style={styles.emptyText}>
            Chưa có ghi chú nào.
          </Text>
        }
      />

      <Text style={styles.sectionTitle}>QUẢN LÝ DỮ LIỆU</Text>

      <View style={styles.dataButtons}>
        <TouchableOpacity
          style={styles.dataButton}
          onPress={handleBackup}
        >
          <Text style={styles.dataButtonText}>Sao lưu dữ liệu</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.dataButton}
          onPress={handleRestore}
        >
          <Text style={styles.dataButtonText}>Khôi phục dữ liệu</Text>
        </TouchableOpacity>
      </View>

      <Text style={styles.footer}>
        MY NOTEBOOK - SỔ TAY CÁ NHÂN
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F5F5',
  },
  contentContainer: {
    padding: 18,
    paddingTop: 50,
    paddingBottom: 40,
  },
  header: {
    marginBottom: 22,
  },
  headerTitle: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#171717',
  },
  headerSubtitle: {
    color: '#777',
    fontSize: 14,
    marginTop: 5,
  },
  statsCard: {
    backgroundColor: '#FFF',
    padding: 20,
    borderRadius: 12,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  statsNumber: {
    fontSize: 32,
    fontWeight: 'bold',
    color: '#171717',
  },
  statsLabel: {
    color: '#777',
    marginBottom: 18,
  },
  statsLine: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  statsItem: {
    alignItems: 'center',
  },
statsCount: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#333',
  },
  statsCategory: {
    color: '#777',
    fontSize: 12,
    marginTop: 4,
  },
  sectionTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#222',
    marginBottom: 12,
    marginTop: 8,
  },
  form: {
    backgroundColor: '#FFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 25,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#333',
    marginBottom: 7,
    marginTop: 8,
  },
  input: {
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 12,
    fontSize: 14,
    backgroundColor: '#FAFAFA',
  },
  contentInput: {
    height: 100,
  },
  categoryRow: {
    flexDirection: 'row',
    marginVertical: 10,
  },
  categoryButton: {
    flex: 1,
    borderWidth: 1,
    borderColor: '#CCC',
    paddingVertical: 10,
    borderRadius: 7,
    alignItems: 'center',
    marginRight: 6,
  },
  categorySelected: {
    backgroundColor: '#222',
    borderColor: '#222',
  },
  categoryButtonText: {
    color: '#555',
    fontSize: 12,
  },
  categorySelectedText: {
    color: '#FFF',
    fontWeight: 'bold',
  },
  mainButton: {
    backgroundColor: '#222',
    padding: 15,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 10,
  },
  mainButtonText: {
    color: '#FFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
  cancelButton: {
    alignItems: 'center',
    padding: 12,
  },
  cancelText: {
    color: '#666',
  },
  searchInput: {
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#DDD',
    borderRadius: 8,
    padding: 13,
    marginBottom: 15,
  },
  noteCard: {
    backgroundColor: '#FFF',
    borderRadius: 10,
    padding: 15,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E5E5',
  },
  noteTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  noteTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#222',
    flex: 1,
  },
  category: {
    fontSize: 11,
    color: '#555',
    backgroundColor: '#EEE',
    padding: 6,
    borderRadius: 5,
  },
  noteContent: {
    color: '#555',
    fontSize: 14,
    lineHeight: 21,
    marginTop: 10,
  },
  noteDate: {
    color: '#999',
    fontSize: 11,
    marginTop: 12,
  },
  noteActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    marginTop: 12,
  },
  editButton: {
    backgroundColor: '#555',
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 6,
    marginRight: 10,
  },
  deleteButton: {
    backgroundColor: '#222',
    paddingHorizontal: 18,
    paddingVertical: 8,
    borderRadius: 6,
  },
  actionText: {
    color: '#FFF',
    fontWeight: '600',
  },
  emptyText: {
    textAlign: 'center',
    color: '#888',
    padding: 25,
    backgroundColor: '#FFF',
    borderRadius: 8,
    marginBottom: 20,
  },
  dataButtons: {
    flexDirection: 'row',
justifyContent: 'space-between',
  },
  dataButton: {
    flex: 1,
    backgroundColor: '#FFF',
    borderWidth: 1,
    borderColor: '#BBB',
    padding: 13,
    borderRadius: 8,
    alignItems: 'center',
    marginRight: 8,
  },
  dataButtonText: {
    color: '#222',
    fontWeight: '600',
    fontSize: 12,
  },
  footer: {
    textAlign: 'center',
    color: '#AAA',
    fontSize: 11,
    marginTop: 30,
  },
});
