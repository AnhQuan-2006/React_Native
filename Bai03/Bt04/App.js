
import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  ScrollView,
  Modal,
  ActivityIndicator,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';

const STORAGE_KEY = 'student_profile';

export default function App() {
  const [form, setForm] = useState({
    studentId: '',
    fullName: '',
    className: '',
    email: '',
    interests: '',
  });

  const [hasProfile, setHasProfile] = useState(false);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState('');
  const [confirmVisible, setConfirmVisible] = useState(false);

  // Tự động đọc hồ sơ khi mở ứng dụng
  useEffect(() => {
    loadProfile();
  }, []);

  const loadProfile = async () => {
    try {
      const savedData = await AsyncStorage.getItem(STORAGE_KEY);

      if (savedData !== null) {
        const profile = JSON.parse(savedData);
        setForm(profile);
        setHasProfile(true);
      }
    } catch (error) {
      setMessage('Không thể đọc dữ liệu hồ sơ!');
    } finally {
      setLoading(false);
    }
  };

  // Cập nhật dữ liệu trong form
  const handleChange = (field, value) => {
    setForm((previous) => ({
      ...previous,
      [field]: value,
    }));
  };

  // Kiểm tra và lưu hồ sơ
  const handleSave = async () => {
    const { studentId, fullName, className, email, interests } = form;

    if (
      !studentId.trim() ||
      !fullName.trim() ||
      !className.trim() ||
      !email.trim() ||
      !interests.trim()
    ) {
      setMessage('Vui lòng nhập đầy đủ tất cả thông tin!');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(email.trim())) {
      setMessage('Địa chỉ email không hợp lệ!');
      return;
    }

    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({
          studentId: studentId.trim(),
          fullName: fullName.trim(),
          className: className.trim(),
          email: email.trim(),
          interests: interests.trim(),
        })
      );

      setHasProfile(true);
      setMessage('Lưu hồ sơ thành công!');
    } catch (error) {
      setMessage('Không thể lưu hồ sơ!');
    }
  };

  // Xóa hồ sơ sau khi xác nhận
  const handleDelete = async () => {
    try {
      await AsyncStorage.removeItem(STORAGE_KEY);

      setForm({
        studentId: '',
        fullName: '',
        className: '',
        email: '',
        interests: '',
      });

      setHasProfile(false);
      setConfirmVisible(false);
      setMessage('Đã xóa hồ sơ thành công!');
    } catch (error) {
      setConfirmVisible(false);
      setMessage('Không thể xóa hồ sơ!');
    }
  };

  if (loading) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#D99A00" />
        <Text style={styles.loadingText}>Đang tải hồ sơ...</Text>
      </View>
    );
  }

  return (
    <KeyboardAvoidingView
      style={styles.container}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}
    >
      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
        showsVerticalScrollIndicator={false}
      >
        {/* Tiêu đề */}
        <View style={styles.header}>
          <Text style={styles.headerIcon}>👨‍🎓</Text>
          <Text style={styles.headerTitle}>
            ỨNG DỤNG HỒ SƠ CÁ NHÂN
          </Text>
          <Text style={styles.headerSubtitle}>
            ProfileApp
          </Text>
          <Text style={styles.student}>
            Nguyễn Anh Quân · Sinh viên
          </Text>
        </View>

        {/* Form nhập thông tin */}
        <View style={styles.formCard}>
          <Text style={styles.sectionTitle}>
            {hasProfile ? 'CẬP NHẬT HỒ SƠ' : 'THÔNG TIN SINH VIÊN'}
          </Text>

          <Text style={styles.label}>Mã sinh viên</Text>
          <TextInput
            style={styles.input}
            placeholder="Nhập mã sinh viên"
            value={form.studentId}
            onChangeText={(value) => handleChange('studentId', value)}
          />

          <Text style={styles.label}>Họ và tên</Text>
          <TextInput
            style={styles.input}
            placeholder="Nhập họ và tên"
            value={form.fullName}
            onChangeText={(value) => handleChange('fullName', value)}
          />

          <Text style={styles.label}>Lớp</Text>
          <TextInput
            style={styles.input}
            placeholder="Nhập lớp"
            value={form.className}
            onChangeText={(value) => handleChange('className', value)}
          />

          <Text style={styles.label}>Email</Text>
          <TextInput
            style={styles.input}
            placeholder="Nhập địa chỉ email"
            value={form.email}
            onChangeText={(value) => handleChange('email', value)}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <Text style={styles.label}>Sở thích</Text>
          <TextInput
            style={[styles.input, styles.multiline]}
            placeholder="Nhập sở thích của bạn"
            value={form.interests}
            onChangeText={(value) => handleChange('interests', value)}
            multiline
          />

          {/* Nút lưu hoặc cập nhật */}
          <TouchableOpacity
            style={styles.saveButton}
            onPress={handleSave}
          >
            <Text style={styles.buttonText}>
              {hasProfile ? 'CẬP NHẬT HỒ SƠ' : 'LƯU HỒ SƠ'}
            </Text>
          </TouchableOpacity>

          {hasProfile && (
            <TouchableOpacity
              style={styles.deleteButton}
              onPress={() => setConfirmVisible(true)}
            >
              <Text style={styles.buttonText}>
                XÓA HỒ SƠ
              </Text>
            </TouchableOpacity>
          )}

          {!!message && (
            <Text style={styles.message}>
              {message}
            </Text>
          )}
        </View>

        {/* Hiển thị hồ sơ đã lưu */}
        {hasProfile && (
          <View style={styles.profileCard}>
            <Text style={styles.profileTitle}>
              HỒ SƠ ĐÃ LƯU
            </Text>

            <ProfileInfo label="Mã sinh viên" value={form.studentId} />
            <ProfileInfo label="Họ và tên" value={form.fullName} />
            <ProfileInfo label="Lớp" value={form.className} />
            <ProfileInfo label="Email" value={form.email} />
            <ProfileInfo label="Sở thích" value={form.interests} />
          </View>
        )}

        <Text style={styles.footer}>
          Bài 3: Sử dụng các API trong React Native
        </Text>
      </ScrollView>

      {/* Hộp thoại xác nhận xóa */}
      <Modal
        visible={confirmVisible}
        transparent
        animationType="fade"
        onRequestClose={() => setConfirmVisible(false)}
      >
        <View style={styles.modalBackground}>
          <View style={styles.modalBox}>
            <Text style={styles.modalIcon}>⚠️</Text>

            <Text style={styles.modalTitle}>
              XÁC NHẬN XÓA
            </Text>

            <Text style={styles.modalText}>
              Bạn có chắc chắn muốn xóa hồ sơ cá nhân này không?
            </Text>

            <View style={styles.modalButtons}>
              <TouchableOpacity
                style={styles.cancelButton}
                onPress={() => setConfirmVisible(false)}
              >
                <Text style={styles.buttonText}>HỦY</Text>
              </TouchableOpacity>

              <TouchableOpacity
                style={styles.confirmButton}
                onPress={handleDelete}
              >
                <Text style={styles.buttonText}>ĐỒNG Ý</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>
      </Modal>
    </KeyboardAvoidingView>
  );
}

// Component hiển thị từng dòng thông tin hồ sơ
function ProfileInfo({ label, value }) {
  return (
    <View style={styles.infoRow}>
      <Text style={styles.infoLabel}>{label}:</Text>
      <Text style={styles.infoValue}>{value}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#FFF9E8',
  },

  scrollContent: {
    paddingBottom: 25,
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#FFF9E8',
  },

  loadingText: {
    marginTop: 10,
    color: '#795800',
  },

  header: {
    backgroundColor: '#FBC02D',
    padding: 22,
    paddingTop: 35,
    alignItems: 'center',
  },

  headerIcon: {
    fontSize: 38,
    marginBottom: 8,
  },

  headerTitle: {
    color: '#333333',
    fontSize: 19,
    fontWeight: 'bold',
    textAlign: 'center',
  },

  headerSubtitle: {
    color: '#5D4037',
    fontSize: 16,
    marginTop: 6,
  },

  student: {
    color: '#333333',
    fontSize: 13,
    marginTop: 8,
  },

  formCard: {
    backgroundColor: '#FFFFFF',
    margin: 14,
    padding: 17,
    borderRadius: 14,
    elevation: 3,
  },

  sectionTitle: {
    color: '#9A6B00',
    fontSize: 18,
    fontWeight: 'bold',
    textAlign: 'center',
    marginBottom: 18,
  },

  label: {
    color: '#374151',
    fontSize: 14,
    fontWeight: 'bold',
    marginBottom: 7,
    marginTop: 10,
  },

  input: {
    backgroundColor: '#FFFCF3',
    borderWidth: 1,
    borderColor: '#E8D69E',
    borderRadius: 9,
    paddingHorizontal: 12,
    paddingVertical: 11,
    fontSize: 14,
    color: '#333333',
  },

  multiline: {
    height: 75,
    textAlignVertical: 'top',
  },

  saveButton: {
    backgroundColor: '#E5A900',
    padding: 14,
    borderRadius: 9,
    alignItems: 'center',
    marginTop: 20,
  },

  deleteButton: {
    backgroundColor: '#D64545',
    padding: 14,
    borderRadius: 9,
    alignItems: 'center',
    marginTop: 10,
  },

  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },

  message: {
    color: '#876000',
    textAlign: 'center',
    fontWeight: 'bold',
    marginTop: 13,
  },

  profileCard: {
    backgroundColor: '#FFFFFF',
    marginHorizontal: 14,
    marginBottom: 15,
    padding: 17,
    borderRadius: 14,
    borderLeftWidth: 5,
    borderLeftColor: '#E5A900',
    elevation: 2,
  },

  profileTitle: {
    color: '#9A6B00',
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  infoRow: {
    marginBottom: 11,
  },

  infoLabel: {
    color: '#795800',
    fontWeight: 'bold',
    fontSize: 13,
  },

  infoValue: {
    color: '#374151',
    fontSize: 14,
    marginTop: 3,
  },

  footer: {
    color: '#9A8050',
    fontSize: 12,
    textAlign: 'center',
    marginTop: 5,
  },

  modalBackground: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.5)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  modalBox: {
    width: '100%',
    backgroundColor: '#FFFFFF',
    padding: 22,
    borderRadius: 15,
    alignItems: 'center',
  },

  modalIcon: {
    fontSize: 38,
    marginBottom: 10,
  },

  modalTitle: {
    color: '#D64545',
    fontSize: 18,
    fontWeight: 'bold',
  },

  modalText: {
    color: '#4B5563',
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 22,
    marginTop: 12,
    marginBottom: 20,
  },

  modalButtons: {
    flexDirection: 'row',
    width: '100%',
    gap: 10,
  },

  cancelButton: {
    flex: 1,
    backgroundColor: '#7B8794',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },

  confirmButton: {
    flex: 1,
    backgroundColor: '#D64545',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
});
