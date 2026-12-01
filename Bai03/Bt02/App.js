
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Keyboard,
  ScrollView,
} from 'react-native';

import * as Clipboard from 'expo-clipboard';

export default function App() {
  const [text, setText] = useState('');
  const [pastedText, setPastedText] = useState('');
  const [copiedText, setCopiedText] = useState('');
  const [message, setMessage] = useState(
    'Chưa có thao tác nào được thực hiện.'
  );

  // 1. Sao chép văn bản
  const handleCopy = async () => {
    if (text.trim() === '') {
      setMessage('Vui lòng nhập nội dung trước khi sao chép!');
      return;
    }

    // Lưu bản dự phòng để sử dụng trên Expo Snack Web
    setCopiedText(text);

    try {
      await Clipboard.setStringAsync(text);

      Keyboard.dismiss();
      setMessage('Sao chép văn bản thành công!');
    } catch (error) {
      Keyboard.dismiss();
      setMessage(
        'Đã lưu nội dung trong ứng dụng. Bạn có thể nhấn Dán!'
      );
    }
  };

  // 2. Dán văn bản
  const handlePaste = async () => {
    try {
      // Thử đọc Clipboard thật trước
      const content = await Clipboard.getStringAsync();

      if (content && content.trim() !== '') {
        setPastedText(content);
        setMessage('Dán văn bản thành công!');
        Keyboard.dismiss();
        return;
      }

      // Nếu Clipboard trống, sử dụng bản dự phòng
      if (copiedText.trim() !== '') {
        setPastedText(copiedText);
        setMessage('Dán văn bản thành công!');
        Keyboard.dismiss();
        return;
      }

      setMessage(
        'Clipboard đang trống! Hãy nhập văn bản và nhấn Sao chép trước.'
      );
    } catch (error) {
      // Trình duyệt không cho đọc Clipboard
      if (copiedText.trim() !== '') {
        setPastedText(copiedText);
        setMessage('Dán văn bản thành công!');
        Keyboard.dismiss();
      } else {
        setMessage(
          'Không thể đọc Clipboard. Hãy nhập văn bản và nhấn Sao chép trước!'
        );
      }
    }
  };

  // 3. Xóa văn bản
  const handleClear = async () => {
    setText('');
    setPastedText('');
    setCopiedText('');
    setMessage('Đã xóa nội dung văn bản!');

    Keyboard.dismiss();

    try {
      await Clipboard.setStringAsync('');
    } catch (error) {
      // Vẫn xóa nội dung trên giao diện nếu Clipboard bị chặn
    }
  };

  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.content}
      keyboardShouldPersistTaps="handled"
    >
      {/* Tiêu đề */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          ỨNG DỤNG SAO CHÉP VĂN BẢN
        </Text>

        <Text style={styles.headerSubtitle}>
          ClipboardApp
        </Text>
      </View>

      {/* Thông tin sinh viên */}
      <View style={styles.studentBox}>
        <Text style={styles.student}>
          Nguyễn Anh Quân
        </Text>

        <Text style={styles.role}>
          Sinh viên
        </Text>

        <Text style={styles.lesson}>
        </Text>
      </View>

      {/* Ô nhập văn bản */}
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>
          NHẬP NỘI DUNG VĂN BẢN
        </Text>

        <TextInput
          style={styles.input}
          placeholder="Nhập nội dung văn bản tại đây..."
          placeholderTextColor="#94A3B8"
          multiline
          value={text}
          onChangeText={setText}
          textAlignVertical="top"
        />

        {/* Đếm ký tự */}
        <Text style={styles.charCount}>
          Số ký tự: {text.length}
        </Text>
      </View>

      {/* Các nút chức năng */}
      <View style={styles.buttonGroup}>
        <TouchableOpacity
          style={[styles.button, styles.copyButton]}
          onPress={handleCopy}
        >
          <Text style={styles.buttonText}>
            SAO CHÉP
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.pasteButton]}
          onPress={handlePaste}
        >
          <Text style={styles.buttonText}>
            DÁN
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.clearButton]}
          onPress={handleClear}
        >
          <Text style={styles.buttonText}>
            XÓA
          </Text>
        </TouchableOpacity>
      </View>

      {/* Nội dung đã dán */}
      <View style={styles.pasteBox}>
        <Text style={styles.sectionTitle}>
          NỘI DUNG ĐƯỢC DÁN TỪ CLIPBOARD
        </Text>

        <View style={styles.pasteContent}>
          <Text style={styles.pasteText}>
            {pastedText || 'Chưa có nội dung được dán.'}
          </Text>
        </View>
      </View>

      {/* Thông báo kết quả */}
      <View style={styles.resultBox}>
        <Text style={styles.resultTitle}>
          KẾT QUẢ THAO TÁC
        </Text>

        <Text style={styles.resultText}>
          {message}
        </Text>
      </View>

      <Text style={styles.footer}>
        React Native - Expo Snack
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },

  content: {
    paddingBottom: 25,
  },

  header: {
    backgroundColor: '#FBC02D',
    padding: 25,
    paddingTop: 45,
    alignItems: 'center',
  },

  headerTitle: {
    color: '#FFFFFF',
    fontSize: 21,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  headerSubtitle: {
    color: '#FFF8E1',
    fontSize: 15,
    marginTop: 8,
  },

  studentBox: {
    alignItems: 'center',
    padding: 18,
  },

  student: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#263238',
  },

  role: {
    color: '#64748B',
    marginTop: 5,
  },

  lesson: {
    color: '#1976D2',
    fontWeight: 'bold',
    marginTop: 8,
  },

  section: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    padding: 18,
    borderRadius: 12,
    marginBottom: 18,
  },

  sectionTitle: {
    color: '#1976D2',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  input: {
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 13,
    height: 130,
    fontSize: 15,
    color: '#334155',
    backgroundColor: '#F8FAFC',
  },

  charCount: {
    textAlign: 'right',
    color: '#64748B',
    marginTop: 10,
    fontSize: 14,
  },

  buttonGroup: {
    marginHorizontal: 20,
    marginBottom: 18,
  },

  button: {
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 12,
  },

  copyButton: {
    backgroundColor: '#219653',
  },

  pasteButton: {
    backgroundColor: '#1976D2',
  },

  clearButton: {
    backgroundColor: '#D64545',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  pasteBox: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    padding: 18,
    borderRadius: 12,
    borderLeftWidth: 5,
    borderLeftColor: '#219653',
    marginBottom: 18,
  },

  pasteContent: {
    backgroundColor: '#F0FDF4',
    borderRadius: 8,
    padding: 12,
    minHeight: 55,
    justifyContent: 'center',
  },

  pasteText: {
    color: '#334155',
    fontSize: 15,
    lineHeight: 23,
  },

  resultBox: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 20,
    padding: 18,
    borderRadius: 12,
    borderLeftWidth: 5,
    borderLeftColor: '#E69B28',
  },

  resultTitle: {
    color: '#D68B19',
    fontWeight: 'bold',
    fontSize: 15,
    marginBottom: 10,
  },

  resultText: {
    color: '#334155',
    fontSize: 15,
    lineHeight: 23,
  },

  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    marginTop: 20,
  },
});
