
import React, {
  useEffect,
  useRef,
  useState,
} from 'react';

import {
  View,
  ActivityIndicator,
  Alert,
  AppState,
  StyleSheet,
} from 'react-native';

import * as Clipboard from 'expo-clipboard';

import HomeScreen from './screens/HomeScreen';
import AddEditScreen from './screens/AddEditScreen';

import {
  saveNotes,
  loadNotes,
  clearDraft,
} from './utils/storage';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [screen, setScreen] = useState('home');
  const [editingNote, setEditingNote] = useState(null);

  const notesRef = useRef([]);
  const appState = useRef(AppState.currentState);

  // Cập nhật danh sách ghi chú mới nhất
  useEffect(() => {
    notesRef.current = notes;
  }, [notes]);

  // Khôi phục dữ liệu khi mở ứng dụng
  useEffect(() => {
    const initialize = async () => {
      try {
        const data = await loadNotes();

        const savedNotes = Array.isArray(data) ? data : [];

        setNotes(savedNotes);
        notesRef.current = savedNotes;
      } catch (error) {
        console.log('Lỗi tải ghi chú:', error);
      } finally {
        setLoading(false);
      }
    };

    initialize();
  }, []);

  // Tự động lưu khi ứng dụng chuyển Background
  useEffect(() => {
    const subscription = AppState.addEventListener(
      'change',
      async (nextState) => {
        if (
          appState.current === 'active' &&
          (nextState === 'inactive' ||
            nextState === 'background')
        ) {
          await saveNotes(notesRef.current);
        }

        appState.current = nextState;
      }
    );

    return () => subscription.remove();
  }, []);

  // Tự động lưu khi danh sách thay đổi
  useEffect(() => {
    if (!loading) {
      saveNotes(notes);
    }
  }, [notes, loading]);

  // Tạo ghi chú mới
  const addNote = () => {
    setEditingNote(null);
    setScreen('editor');
  };

  // Chỉnh sửa ghi chú
  const editNote = (note) => {
    setEditingNote(note);
    setScreen('editor');
  };

  // Lưu ghi chú
  const saveNote = async (data) => {
    let updatedNotes;

    if (editingNote) {
      updatedNotes = notesRef.current.map((item) =>
        String(item.id) === String(editingNote.id)
          ? {
              ...item,
              ...data,
              date: new Date().toLocaleString('vi-VN'),
            }
          : item
      );
    } else {
      const newNote = {
        id: Date.now().toString(),
        ...data,
        important: false,
        date: new Date().toLocaleString('vi-VN'),
      };

      updatedNotes = [newNote, ...notesRef.current];
    }

    notesRef.current = updatedNotes;
    setNotes(updatedNotes);

    await saveNotes(updatedNotes);
    await clearDraft();

    setEditingNote(null);
    setScreen('home');

    Alert.alert(
      'Thành công',
      editingNote
        ? 'Đã cập nhật ghi chú!'
        : 'Đã thêm ghi chú mới!'
    );
  };

  // Xóa ghi chú
  const deleteNote = async (id) => {
    try {
      const updatedNotes = notesRef.current.filter(
        (note) => String(note.id) !== String(id)
      );

      if (updatedNotes.length === notesRef.current.length) {
        Alert.alert('Thông báo', 'Không tìm thấy ghi chú cần xóa!');
        return;
      }

      // Cập nhật danh sách
      notesRef.current = updatedNotes;
      setNotes(updatedNotes);

      // Lưu danh sách mới
      await saveNotes(updatedNotes);

      Alert.alert('Thành công', 'Đã xóa ghi chú!');
    } catch (error) {
      console.log('Lỗi xóa ghi chú:', error);
      Alert.alert('Lỗi', 'Không thể xóa ghi chú!');
    }
  };

  // Đánh dấu ghi chú quan trọng
  const toggleImportant = (id) => {
    const updatedNotes = notesRef.current.map((note) =>
      String(note.id) === String(id)
        ? {
            ...note,
            important: !note.important,
          }
        : note
    );

    notesRef.current = updatedNotes;
    setNotes(updatedNotes);
    saveNotes(updatedNotes);
  };

  // Sao chép ghi chú
  const copyNote = async (note) => {
    try {
      const text = `${note.title}\n${note.content}`;

      await Clipboard.setStringAsync(text);

      Alert.alert(
        'Thành công',
        'Đã sao chép ghi chú vào Clipboard!'
      );
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể sao chép ghi chú!');
    }
  };

  // Quay lại màn hình chính
  const goBack = () => {
    setEditingNote(null);
    setScreen('home');
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator
          size="large"
          color="#E5A13A"
        />
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {screen === 'home' ? (
        <HomeScreen
          notes={notes}
          onAdd={addNote}
          onEdit={editNote}
          onDelete={deleteNote}
          onToggleImportant={toggleImportant}
          onCopy={copyNote}
        />
      ) : (
        <AddEditScreen
          note={editingNote}
          onSave={saveNote}
          onBack={goBack}
        />
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9ED',
  },
  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
});
