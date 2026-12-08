
import React, { useEffect, useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
  Alert,
  Platform
} from 'react-native';

import NoteList from './components/NoteList';
import NoteForm from './components/NoteForm';

import {
  loadNotes,
  saveNotes,
  backupNotes,
  restoreNotes
} from './components/Storage';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [search, setSearch] = useState('');
  const [editingNote, setEditingNote] = useState(null);
  const [editModalVisible, setEditModalVisible] = useState(false);

  useEffect(() => {
    loadData();
  }, []);

  // Đọc dữ liệu khi mở ứng dụng
  const loadData = async () => {
    const data = await loadNotes();
    setNotes(Array.isArray(data) ? data : []);
  };

  // Lưu danh sách ghi chú
  const saveData = async (data) => {
    const result = await saveNotes(data);

    if (result) {
      setNotes(data);
      return true;
    }

    return false;
  };

  // Thêm hoặc cập nhật ghi chú
  const handleSaveNote = async (note) => {
    let updatedNotes;

    const exists = notes.some(
      item => String(item.id) === String(note.id)
    );

    if (exists) {
      updatedNotes = notes.map(item =>
        String(item.id) === String(note.id)
          ? note
          : item
      );
    } else {
      updatedNotes = [note, ...notes];
    }

    const result = await saveData(updatedNotes);

    if (result) {
      setEditingNote(null);
      setEditModalVisible(false);

      if (Platform.OS === 'web') {
        window.alert(
          exists
            ? 'Cập nhật ghi chú thành công!'
            : 'Thêm ghi chú thành công!'
        );
      } else {
        Alert.alert(
          'Thành công',
          exists
            ? 'Cập nhật ghi chú thành công!'
            : 'Thêm ghi chú thành công!'
        );
      }
    } else {
      if (Platform.OS === 'web') {
        window.alert('Không thể lưu ghi chú!');
      } else {
        Alert.alert('Lỗi', 'Không thể lưu ghi chú!');
      }
    }
  };

  // Mở giao diện sửa
  const handleEdit = (note) => {
    setEditingNote(note);
    setEditModalVisible(true);
  };

  // Đóng giao diện sửa
  const handleCancelEdit = () => {
    setEditingNote(null);
    setEditModalVisible(false);
  };

  // Xóa ghi chú
  // Hộp thoại xác nhận đã được xử lý trong NoteList.js
  const handleDelete = async (id) => {
    try {
      const updatedNotes = notes.filter(
        item => String(item.id) !== String(id)
      );

      const result = await saveNotes(updatedNotes);

      if (result) {
        setNotes(updatedNotes);

        if (
          editingNote &&
          String(editingNote.id) === String(id)
        ) {
          handleCancelEdit();
        }
      } else {
        if (Platform.OS === 'web') {
          window.alert('Không thể xóa ghi chú!');
        } else {
          Alert.alert('Lỗi', 'Không thể xóa ghi chú!');
        }
      }
    } catch (error) {
      console.log('Lỗi xóa:', error);

      if (Platform.OS === 'web') {
        window.alert('Đã xảy ra lỗi khi xóa ghi chú!');
      } else {
        Alert.alert('Lỗi', 'Đã xảy ra lỗi khi xóa ghi chú!');
      }
    }
  };

  // SAO LƯU DỮ LIỆU
  const handleBackup = async () => {
    try {
      const result = await backupNotes(notes);

      if (result) {
        if (Platform.OS === 'web') {
          window.alert('Sao lưu dữ liệu thành công!');
        } else {
          Alert.alert(
            'Thành công',
            'Sao lưu dữ liệu thành công!'
          );
        }
      } else {
        if (Platform.OS === 'web') {
          window.alert('Sao lưu dữ liệu thất bại!');
        } else {
          Alert.alert('Lỗi', 'Sao lưu dữ liệu thất bại!');
        }
      }
    } catch (error) {
      console.log('Lỗi sao lưu:', error);
    }
  };

  // KHÔI PHỤC DỮ LIỆU
  const handleRestore = async () => {
    try {
      let confirmed = false;

      if (Platform.OS === 'web') {
        confirmed = window.confirm(
          'Bạn có chắc chắn muốn khôi phục dữ liệu đã sao lưu không? Dữ liệu hiện tại sẽ được thay thế.'
        );
      } else {
        confirmed = await new Promise(resolve => {
          Alert.alert(
            'Xác nhận khôi phục',
            'Dữ liệu hiện tại sẽ được thay thế bằng dữ liệu đã sao lưu. Bạn có chắc chắn không?',
            [
              {
                text: 'Hủy',
                style: 'cancel',
                onPress: () => resolve(false)
              },
              {
                text: 'Khôi phục',
                style: 'destructive',
                onPress: () => resolve(true)
              }
            ],
            {
              cancelable: true,
              onDismiss: () => resolve(false)
            }
          );
        });
      }

      if (!confirmed) {
        return;
      }

      const data = await restoreNotes();

      if (data === null) {
        if (Platform.OS === 'web') {
          window.alert('Chưa có dữ liệu sao lưu!');
        } else {
          Alert.alert(
            'Thông báo',
            'Chưa có dữ liệu sao lưu!'
          );
        }
        return;
      }

      setNotes(data);

      if (Platform.OS === 'web') {
        window.alert('Khôi phục dữ liệu thành công!');
      } else {
        Alert.alert(
          'Thành công',
          'Khôi phục dữ liệu thành công!'
        );
      }
    } catch (error) {
      console.log('Lỗi khôi phục:', error);

      if (Platform.OS === 'web') {
        window.alert('Khôi phục dữ liệu thất bại!');
      } else {
        Alert.alert('Lỗi', 'Khôi phục dữ liệu thất bại!');
      }
    }
  };

  // Tìm kiếm ghi chú
  const filteredNotes = notes.filter(item => {
    const keyword = search.toLowerCase().trim();

    return (
      (item.title || '').toLowerCase().includes(keyword) ||
      (item.content || '').toLowerCase().includes(keyword) ||
      (item.category || '').toLowerCase().includes(keyword)
    );
  });

  // Thống kê theo danh mục
  const countByCategory = (category) => {
    return notes.filter(
      item => item.category === category
    ).length;
  };

  return (
    <View style={styles.container}>
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >

        {/* HEADER */}
        <View style={styles.header}>
          <Text style={styles.headerTitle}>
            MY NOTEBOOK
          </Text>

          <Text style={styles.headerSubtitle}>
            Sổ tay ghi chú cá nhân
          </Text>

          <Text style={styles.student}>
            Nguyễn Anh Quân · Sinh viên
          </Text>
        </View>

        {/* THỐNG KÊ */}
        <View style={styles.statistics}>
          <Text style={styles.statTitle}>
            THỐNG KÊ GHI CHÚ
          </Text>

          <View style={styles.statRow}>
            <View style={styles.statBox}>
              <Text style={styles.statNumber}>
                {notes.length}
              </Text>
              <Text style={styles.statLabel}>
                Tổng ghi chú
              </Text>
            </View>

            <View style={styles.statBox}>
              <Text style={styles.statNumber}>
                {countByCategory('Học tập')}
              </Text>
              <Text style={styles.statLabel}>
                Học tập
              </Text>
            </View>

            <View style={styles.statBox}>
              <Text style={styles.statNumber}>
                {countByCategory('Công việc')}
              </Text>
              <Text style={styles.statLabel}>
                Công việc
              </Text>
            </View>

            <View style={styles.statBox}>
              <Text style={styles.statNumber}>
                {countByCategory('Cá nhân')}
              </Text>
              <Text style={styles.statLabel}>
                Cá nhân
              </Text>
            </View>
          </View>
        </View>

        {/* THÊM GHI CHÚ */}
        <NoteForm
          onSave={handleSaveNote}
          editingNote={null}
        />

        {/* TÌM KIẾM */}
        <View style={styles.searchContainer}>
          <Text style={styles.searchTitle}>
            TÌM KIẾM GHI CHÚ
          </Text>

          <TextInput
            style={styles.searchInput}
            placeholder="Nhập tiêu đề, nội dung hoặc danh mục..."
            value={search}
            onChangeText={setSearch}
          />
        </View>

        {/* DANH SÁCH */}
        <NoteList
          notes={filteredNotes}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />

        {/* SAO LƯU VÀ KHÔI PHỤC */}
        <View style={styles.storageContainer}>
          <Text style={styles.storageTitle}>
            QUẢN LÝ DỮ LIỆU
          </Text>

          <TouchableOpacity
            style={styles.backupButton}
            onPress={handleBackup}
          >
            <Text style={styles.storageButtonText}>
              Sao lưu dữ liệu
            </Text>
          </TouchableOpacity>

          <TouchableOpacity
            style={styles.restoreButton}
            onPress={handleRestore}
          >
            <Text style={styles.storageButtonText}>
              Khôi phục dữ liệu
            </Text>
          </TouchableOpacity>
        </View>

      </ScrollView>

      {/* MODAL SỬA GHI CHÚ */}
      <Modal
        visible={editModalVisible}
        transparent={true}
        animationType="slide"
        onRequestClose={handleCancelEdit}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalContent}>
            <NoteForm
              onSave={handleSaveNote}
              editingNote={editingNote}
              onCancel={handleCancelEdit}
            />
          </View>
        </View>
      </Modal>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F5F6FA'
  },

  scrollContent: {
    padding: 15,
    paddingBottom: 30
  },

  header: {
    backgroundColor: '#E58B45',
    padding: 22,
    borderRadius: 12,
    marginBottom: 15,
    alignItems: 'center'
  },

  headerTitle: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#FFFFFF'
  },

  headerSubtitle: {
    fontSize: 16,
    color: '#FFFFFF',
    marginTop: 5
  },

  student: {
    fontSize: 13,
    color: '#FFFFFF',
    marginTop: 10
  },

  statistics: {
    backgroundColor: '#FFFFFF',
    padding: 13,
    borderRadius: 10,
    marginBottom: 15,
    borderWidth: 1,
    borderColor: '#DDDDDD'
  },

  statTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 12
  },

  statRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 8
  },

  statBox: {
    backgroundColor: '#FFF3E8',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    width: '48%'
  },

  statNumber: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#E58B45'
  },

  statLabel: {
    fontSize: 13,
    color: '#444444',
    marginTop: 4
  },

  searchContainer: {
    backgroundColor: '#FFFFFF',
    padding: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: '#DDDDDD',
    marginBottom: 15
  },

  searchTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 10
  },

  searchInput: {
    borderWidth: 1,
    borderColor: '#CCCCCC',
    borderRadius: 6,
    padding: 11,
    backgroundColor: '#FFFFFF'
  },

  storageContainer: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DDDDDD',
    borderRadius: 10,
    padding: 13,
    marginTop: 10
  },

  storageTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#333333',
    marginBottom: 12
  },

  backupButton: {
    backgroundColor: '#E58B45',
    padding: 13,
    borderRadius: 7,
    alignItems: 'center',
    marginBottom: 10
  },

  restoreButton: {
    backgroundColor: '#5B9B75',
    padding: 13,
    borderRadius: 7,
    alignItems: 'center'
  },

  storageButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15
  },

  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    padding: 15
  },

  modalContent: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    maxHeight: '90%'
  }
});
