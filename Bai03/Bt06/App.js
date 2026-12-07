
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  StatusBar,
  Alert,
  AppState,
} from 'react-native';

import * as Clipboard from 'expo-clipboard';

import HomeScreen from './screens/HomeScreen';
import AddEditScreen from './screens/AddEditScreen';

import {
  loadNotes,
  saveNotes,
} from './utils/storage';

export default function App() {
  const [notes, setNotes] = useState([]);
  const [currentNote, setCurrentNote] = useState(null);
  const [screen, setScreen] = useState('home');
  const [loading, setLoading] = useState(true);

  const notesRef = useRef([]);

  // Tải dữ liệu
  useEffect(() => {
    const loadData = async () => {
      try {
        const data = await loadNotes();
        const savedNotes = Array.isArray(data) ? data : [];

        notesRef.current = savedNotes;
        setNotes(savedNotes);
      } catch (error) {
        console.log('Lỗi tải ghi chú:', error);
      } finally {
        setLoading(false);
      }
    };

    loadData();
  }, []);

  // Lưu khi danh sách thay đổi
  useEffect(() => {
    if (!loading) {
      notesRef.current = notes;
      saveNotes(notes);
    }
  }, [notes, loading]);

  // Lưu khi ứng dụng chuyển Background
  useEffect(() => {
    const subscription = AppState.addEventListener(
      'change',
      (state) => {
        if (state === 'background' || state === 'inactive') {
          saveNotes(notesRef.current);
        }
      }
    );

    return () => subscription.remove();
  }, []);

  // Thêm hoặc sửa ghi chú
  const handleSave = async (note) => {
    let updated;

    if (currentNote) {
      updated = notesRef.current.map((item) =>
        String(item.id) === String(note.id) ? note : item
      );
    } else {
      updated = [note, ...notesRef.current];
    }

    notesRef.current = updated;
    setNotes(updated);

    await saveNotes(updated);

    setCurrentNote(null);
    setScreen('home');
  };

  // XÓA GHI CHÚ
  const handleDelete = async (id) => {
    try {
      const updated = notesRef.current.filter(
        (item) => String(item.id) !== String(id)
      );

      notesRef.current = updated;
      setNotes(updated);

      await saveNotes(updated);

      Alert.alert('Thông báo', 'Đã xóa ghi chú thành công!');
    } catch (error) {
      console.log('Lỗi xóa:', error);
      Alert.alert('Lỗi', 'Không thể xóa ghi chú!');
    }
  };

  // Đánh dấu hoặc bỏ đánh dấu quan trọng
  const handleToggleImportant = async (id) => {
    const updated = notesRef.current.map((item) => {
      if (String(item.id) === String(id)) {
        return {
          ...item,
          important: !item.important,
        };
      }

      return item;
    });

    notesRef.current = updated;
    setNotes(updated);

    await saveNotes(updated);
  };

  // Sao chép nội dung
  const handleCopy = async (text) => {
    try {
      await Clipboard.setStringAsync(text);
      Alert.alert('Thông báo', 'Đã sao chép nội dung!');
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể sao chép nội dung!');
    }
  };

  const handleEdit = (note) => {
    setCurrentNote(note);
    setScreen('edit');
  };

  const handleAdd = () => {
    setCurrentNote(null);
    setScreen('add');
  };

  const handleCancel = () => {
    setCurrentNote(null);
    setScreen('home');
  };

  if (loading) {
    return <View style={styles.container} />;
  }

  return (
    <View style={styles.container}>
      <StatusBar
        backgroundColor="#E9A438"
        barStyle="light-content"
      />

      {screen === 'home' ? (
        <HomeScreen
          notes={notes}
          onAdd={handleAdd}
          onEdit={handleEdit}
          onDelete={handleDelete}
          onToggleImportant={handleToggleImportant}
          onCopy={handleCopy}
        />
      ) : (
        <AddEditScreen
          key={currentNote ? String(currentNote.id) : 'new-note'}
          note={currentNote}
          onSave={handleSave}
          onCancel={handleCancel}
        />
      )}
    </View>
  );
}

const styles = {
  container: {
    flex: 1,
    backgroundColor: '#FFF9ED',
  },
};
