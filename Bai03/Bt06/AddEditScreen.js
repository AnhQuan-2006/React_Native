
import React, {
  useEffect,
  useState,
  useRef,
  useCallback,
} from 'react';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  BackHandler,
  Alert,
  AppState,
} from 'react-native';

import * as Clipboard from 'expo-clipboard';

import NoteEditor from '../components/NoteEditor';

import {
  saveDraft,
  loadDraft,
} from '../utils/storage';

export default function AddEditScreen({
  note,
  onSave,
  onBack,
}) {
  const [title, setTitle] = useState(note?.title || '');
  const [content, setContent] = useState(note?.content || '');
  const [category, setCategory] = useState(
    note?.category || 'Cá nhân'
  );

  const [draftReady, setDraftReady] = useState(!!note);

  const draftRef = useRef({
    title: note?.title || '',
    content: note?.content || '',
    category: note?.category || 'Cá nhân',
  });

  useEffect(() => {
    let active = true;

    const restoreDraft = async () => {
      if (!note) {
        const draft = await loadDraft();

        if (active && draft) {
          setTitle(draft.title || '');
          setContent(draft.content || '');
          setCategory(draft.category || 'Cá nhân');

          draftRef.current = {
            title: draft.title || '',
            content: draft.content || '',
            category: draft.category || 'Cá nhân',
          };
        }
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

  useEffect(() => {
    draftRef.current = {
      title,
      content,
      category,
    };
  }, [title, content, category]);

  useEffect(() => {
    if (!draftReady || note) return;

    const timer = setTimeout(() => {
      saveDraft(draftRef.current);
    }, 300);

    return () => clearTimeout(timer);
  }, [title, content, category, draftReady, note]);

  useEffect(() => {
    const subscription = AppState.addEventListener(
      'change',
      (nextState) => {
        if (
          nextState === 'background' ||
          nextState === 'inactive'
        ) {
          if (!note && draftReady) {
            saveDraft(draftRef.current);
          }
        }
      }
    );

    return () => subscription.remove();
  }, [note, draftReady]);

  const goBack = useCallback(() => {
    onBack();
  }, [onBack]);

  useEffect(() => {
    const subscription = BackHandler.addEventListener(
      'hardwareBackPress',
      () => {
        goBack();
        return true;
      }
    );

    return () => subscription.remove();
  }, [goBack]);

  const pasteContent = async () => {
    try {
      const text = await Clipboard.getStringAsync();

      if (text) {
        setContent(text);
      } else {
        Alert.alert('Thông báo', 'Clipboard đang trống!');
      }
    } catch (error) {
      Alert.alert('Lỗi', 'Không thể đọc Clipboard!');
    }
  };

  const copyContent = async () => {
    if (!content.trim()) {
      Alert.alert('Thông báo', 'Chưa có nội dung để sao chép!');
      return;
    }

    await Clipboard.setStringAsync(content);

    Alert.alert(
      'Thành công',
      'Đã sao chép nội dung ghi chú!'
    );
  };

  const handleSave = () => {
    if (!title.trim() && !content.trim()) {
      Alert.alert(
        'Thông báo',
        'Vui lòng nhập tiêu đề hoặc nội dung ghi chú!'
      );
      return;
    }

    onSave({
      title: title.trim(),
      content: content.trim(),
      category,
    });
  };

  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <TouchableOpacity onPress={goBack}>
          <Text style={styles.back}>‹ Quay lại</Text>
        </TouchableOpacity>

        <Text style={styles.headerTitle}>
          {note ? 'Sửa ghi chú' : 'Ghi chú mới'}
        </Text>

        <View style={{ width: 65 }} />
      </View>

      <ScrollView
        style={styles.body}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        <NoteEditor
          title={title}
          setTitle={setTitle}
          content={content}
          setContent={setContent}
          category={category}
          setCategory={setCategory}
          onSave={handleSave}
          onPaste={pasteContent}
          onCopy={copyContent}
          isEditing={!!note}
        />
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9ED',
  },
  header: {
    height: 60,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 18,
    backgroundColor: '#E5A13A',
  },
  back: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  body: {
    flex: 1,
    paddingHorizontal: 18,
  },
});
