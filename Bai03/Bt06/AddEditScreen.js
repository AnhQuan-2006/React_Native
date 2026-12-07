
import React, { useState, useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Keyboard,
  AppState,
  BackHandler,
} from 'react-native';

import * as Clipboard from 'expo-clipboard';

import NoteEditor from '../components/NoteEditor';

import {
  saveDraft,
  loadDraft,
  clearDraft,
} from '../utils/storage';

export default function AddEditScreen({
  note,
  onSave,
  onCancel,
}) {
  const [title, setTitle] = useState(note ? note.title : '');
  const [content, setContent] = useState(note ? note.content : '');
  const [category, setCategory] = useState(
    note ? note.category : 'Cá nhân'
  );
  const [draftReady, setDraftReady] = useState(false);

  const draftRef = useRef({
    title: note ? note.title : '',
    content: note ? note.content : '',
    category: note ? note.category : 'Cá nhân',
  });

  // Luôn cập nhật nội dung mới nhất
  draftRef.current = {
    title,
    content,
    category,
  };

  // Khôi phục bản nháp khi mở màn hình thêm ghi chú
  useEffect(() => {
    let active = true;

    const restoreDraft = async () => {
      if (note) {
        setDraftReady(true);
        return;
      }

      const draft = await loadDraft();

      if (active && draft) {
        const restoredTitle = draft.title || '';
        const restoredContent = draft.content || '';
        const restoredCategory = draft.category || 'Cá nhân';

        setTitle(restoredTitle);
        setContent(restoredContent);
        setCategory(restoredCategory);

        draftRef.current = {
          title: restoredTitle,
          content: restoredContent,
          category: restoredCategory,
        };
      }

      if (active) {
        setDraftReady(true);
      }
    };

    restoreDraft();

    return () => {
      active = false;
    };
  }, [note]);

  // Tự động lưu bản nháp sau khi người dùng nhập
  useEffect(() => {
    if (!draftReady || note) return;

    const timer = setTimeout(() => {
      saveDraft(draftRef.current);
    }, 500);

    return () => clearTimeout(timer);
  }, [title, content, category, draftReady, note]);

  // Lưu bản nháp khi ứng dụng chuyển sang Background
  useEffect(() => {
    const subscription = AppState.addEventListener(
      'change',
      (state) => {
        if (
          !note &&
          (state === 'background' || state === 'inactive')
        ) {
          saveDraft(draftRef.current);
        }
      }
    );

    return () => subscription.remove();
  }, [note]);

  // Xử lý nút quay lại trên điện thoại
  useEffect(() => {
    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        onCancel();
        return true;
      }
    );

    return () => subscription.remove();
  }, [onCancel]);

  // Lưu ghi chú
  const handleSave = async () => {
    if (!title.trim() || !content.trim()) {
      Alert.alert(
        'Thông báo',
        'Vui lòng nhập tiêu đề và nội dung!'
      );
      return;
    }

    Keyboard.dismiss();

    const savedNote = {
      id: note ? note.id : Date.now().toString(),
      title: title.trim(),
      content: content.trim(),
      category,
      important: note ? note.important : false,
      createdAt: note
        ? note.createdAt
        : new Date().toLocaleString('vi-VN'),
    };

    await clearDraft();
    onSave(savedNote);
  };

  // Sao chép nội dung
  const handleCopy = async () => {
    if (!content.trim()) {
      Alert.alert(
        'Thông báo',
        'Chưa có nội dung để sao chép!'
      );
      return;
    }

    await Clipboard.setStringAsync(content);

    Alert.alert(
      'Thông báo',
      'Đã sao chép nội dung!'
    );
  };

  // Dán nội dung từ Clipboard
  const handlePaste = async () => {
    try {
      const text = await Clipboard.getStringAsync();

      if (text) {
        setContent((current) => {
          return current ? current + '\n' + text : text;
        });
      } else {
        Alert.alert(
          'Thông báo',
          'Clipboard đang trống!'
        );
      }
    } catch (error) {
      Alert.alert(
        'Lỗi',
        'Không thể đọc Clipboard!'
      );
    }
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={onCancel}>
          <Text style={styles.back}>‹ Quay lại</Text>
        </TouchableOpacity>

        <Text style={styles.heading}>
          {note ? 'Sửa ghi chú' : 'Thêm ghi chú'}
        </Text>
      </View>

      <NoteEditor
        title={title}
        setTitle={setTitle}
        content={content}
        setContent={setContent}
        category={category}
        setCategory={setCategory}
        onSave={handleSave}
        onCopy={handleCopy}
        onPaste={handlePaste}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9ED',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#E9A438',
    padding: 16,
  },
  back: {
    color: '#FFFFFF',
    fontSize: 14,
    fontWeight: 'bold',
    marginRight: 20,
  },
  heading: {
    color: '#FFFFFF',
    fontSize: 17,
    fontWeight: 'bold',
  },
});
