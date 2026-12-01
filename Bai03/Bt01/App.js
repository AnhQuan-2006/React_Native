
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Modal,
  Platform,
} from 'react-native';

export default function App() {
  const [saved, setSaved] = useState(false);
  const [result, setResult] = useState(
    'Chưa có thao tác nào được thực hiện.'
  );
  const [sessionEnded, setSessionEnded] = useState(false);

  const [dialog, setDialog] = useState({
    visible: false,
    title: '',
    message: '',
    buttons: [],
  });

  // Đóng hộp thoại
  const closeDialog = () => {
    setDialog({
      visible: false,
      title: '',
      message: '',
      buttons: [],
    });
  };

  // Hiển thị thông báo
  const showMessage = (title, message) => {
    if (Platform.OS === 'web') {
      setDialog({
        visible: true,
        title,
        message,
        buttons: [
          {
            text: 'Đóng',
            action: closeDialog,
          },
        ],
      });
    } else {
      Alert.alert(title, message);
    }
  };

  // 1. Lưu thông tin
  const handleSave = () => {
    setSaved(true);
    setResult('Bạn đã chọn: Lưu thông tin thành công.');

    showMessage(
      'Thông báo',
      'Lưu thông tin thành công!'
    );
  };

  // 2. Xóa dữ liệu
  const handleDelete = () => {
    const confirmDelete = () => {
      setSaved(false);
      setResult('Bạn đã chọn: Đồng ý xóa dữ liệu.');
      closeDialog();
    };

    const cancelDelete = () => {
      setResult('Bạn đã chọn: Hủy bỏ xóa dữ liệu.');
      closeDialog();
    };

    if (Platform.OS === 'web') {
      setDialog({
        visible: true,
        title: 'Xác nhận xóa',
        message: 'Bạn có chắc chắn muốn xóa dữ liệu không?',
        buttons: [
          {
            text: 'Đồng ý',
            action: confirmDelete,
          },
          {
            text: 'Hủy bỏ',
            action: cancelDelete,
          },
        ],
      });
    } else {
      Alert.alert(
        'Xác nhận xóa',
        'Bạn có chắc chắn muốn xóa dữ liệu không?',
        [
          {
            text: 'Đồng ý',
            style: 'destructive',
            onPress: confirmDelete,
          },
          {
            text: 'Hủy bỏ',
            style: 'cancel',
            onPress: cancelDelete,
          },
        ],
        { cancelable: true }
      );
    }
  };

  // 3. Thoát ứng dụng
  const handleExit = () => {
    const confirmExit = () => {
      setSessionEnded(true);
      setResult('Bạn đã chọn: Đồng ý kết thúc phiên làm việc.');
      closeDialog();
    };

    const cancelExit = () => {
      setResult('Bạn đã chọn: Hủy bỏ thoát ứng dụng.');
      closeDialog();
    };

    if (Platform.OS === 'web') {
      setDialog({
        visible: true,
        title: 'Xác nhận thoát',
        message: 'Bạn có chắc chắn muốn kết thúc phiên làm việc?',
        buttons: [
          {
            text: 'Đồng ý',
            action: confirmExit,
          },
          {
            text: 'Hủy bỏ',
            action: cancelExit,
          },
        ],
      });
    } else {
      Alert.alert(
        'Xác nhận thoát',
        'Bạn có chắc chắn muốn kết thúc phiên làm việc?',
        [
          {
            text: 'Đồng ý',
            onPress: confirmExit,
          },
          {
            text: 'Hủy bỏ',
            style: 'cancel',
            onPress: cancelExit,
          },
        ],
        { cancelable: true }
      );
    }
  };

  return (
    <View style={styles.container}>
      {/* Tiêu đề */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          ỨNG DỤNG XÁC NHẬN THAO TÁC
        </Text>

        <Text style={styles.headerSubtitle}>
         
        </Text>
      </View>

      <View style={styles.content}>
        <Text style={styles.student}>
          Nguyễn Anh Quân
        </Text>

        <Text style={styles.role}>
          Sinh viên
        </Text>

        {/* Trạng thái dữ liệu */}
        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>
            QUẢN LÝ THÔNG TIN
          </Text>

          <Text style={styles.infoText}>
            Trạng thái dữ liệu:
            {saved ? ' Đã lưu' : ' Chưa lưu'}
          </Text>
        </View>

        {/* Nút lưu */}
        <TouchableOpacity
          style={[styles.button, styles.saveButton]}
          onPress={handleSave}
          disabled={sessionEnded}
        >
          <Text style={styles.buttonText}>
            ✓  Lưu thông tin
          </Text>
        </TouchableOpacity>

        {/* Nút xóa */}
        <TouchableOpacity
          style={[styles.button, styles.deleteButton]}
          onPress={handleDelete}
          disabled={sessionEnded}
        >
          <Text style={styles.buttonText}>
            ✕  Xóa dữ liệu
          </Text>
        </TouchableOpacity>

        {/* Nút thoát */}
        <TouchableOpacity
          style={[styles.button, styles.exitButton]}
          onPress={handleExit}
          disabled={sessionEnded}
        >
          <Text style={styles.buttonText}>
            ⇥  Thoát
          </Text>
        </TouchableOpacity>

        {/* Kết quả thao tác */}
        <View style={styles.resultBox}>
          <Text style={styles.resultTitle}>
            KẾT QUẢ THAO TÁC
          </Text>

          <Text style={styles.resultText}>
            {result}
          </Text>
        </View>

        {sessionEnded && (
          <Text style={styles.ended}>
            Phiên làm việc đã kết thúc!
          </Text>
        )}
      </View>

      <Text style={styles.footer}>
        React Native - Expo Snack
      </Text>

      {/* Hộp thoại xác nhận dành cho Web */}
      <Modal
        transparent
        visible={dialog.visible}
        animationType="fade"
        onRequestClose={closeDialog}
      >
        <View style={styles.overlay}>
          <View style={styles.modalBox}>
            <Text style={styles.modalTitle}>
              {dialog.title}
            </Text>

            <Text style={styles.modalMessage}>
              {dialog.message}
            </Text>

            <View style={styles.modalButtons}>
              {(dialog.buttons || []).map((item, index) => (
                <TouchableOpacity
                  key={index}
                  style={[
                    styles.modalButton,
                    index === 0
                      ? styles.modalPrimary
                      : styles.modalSecondary,
                  ]}
                  onPress={item.action}
                >
                  <Text
                    style={[
                      styles.modalButtonText,
                      index !== 0 && { color: '#333' },
                    ]}
                  >
                    {item.text}
                  </Text>
                </TouchableOpacity>
              ))}
            </View>
          </View>
        </View>
      </Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },

  header: {
    backgroundColor: '#1976D2',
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
    color: '#E3F2FD',
    fontSize: 14,
    marginTop: 8,
  },

  content: {
    padding: 22,
    alignItems: 'center',
  },

  student: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#263238',
    marginTop: 10,
  },

  role: {
    fontSize: 15,
    color: '#64748B',
    marginTop: 5,
    marginBottom: 25,
  },

  infoBox: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    padding: 17,
    borderRadius: 12,
    marginBottom: 22,
    borderLeftWidth: 5,
    borderLeftColor: '#1976D2',
  },

  infoTitle: {
    color: '#1976D2',
    fontSize: 15,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  infoText: {
    fontSize: 15,
    color: '#475569',
  },

  button: {
    width: '100%',
    padding: 16,
    borderRadius: 10,
    alignItems: 'center',
    marginBottom: 14,
  },

  saveButton: {
    backgroundColor: '#219653',
  },

  deleteButton: {
    backgroundColor: '#E69B28',
  },

  exitButton: {
    backgroundColor: '#D64545',
  },

  buttonText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },

  resultBox: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    padding: 18,
    borderRadius: 12,
    marginTop: 12,
    borderLeftWidth: 5,
    borderLeftColor: '#219653',
  },

  resultTitle: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#219653',
    marginBottom: 12,
  },

  resultText: {
    color: '#334155',
    fontSize: 15,
    lineHeight: 23,
  },

  ended: {
    color: '#D64545',
    fontWeight: 'bold',
    marginTop: 15,
  },

  footer: {
    textAlign: 'center',
    color: '#94A3B8',
    marginTop: 12,
    marginBottom: 15,
  },

  overlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  modalBox: {
    backgroundColor: '#FFFFFF',
    width: '100%',
    maxWidth: 350,
    padding: 22,
    borderRadius: 15,
  },

  modalTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    color: '#1976D2',
    marginBottom: 12,
  },

  modalMessage: {
    fontSize: 15,
    color: '#475569',
    lineHeight: 23,
    marginBottom: 22,
  },

  modalButtons: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 10,
  },

  modalButton: {
    paddingVertical: 11,
    paddingHorizontal: 17,
    borderRadius: 8,
  },

  modalPrimary: {
    backgroundColor: '#1976D2',
  },

  modalSecondary: {
    backgroundColor: '#E2E8F0',
  },

  modalButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
