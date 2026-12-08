
import React, { useState, useEffect } from 'react';

import {
  View,
  Text,
  TextInput,
  StyleSheet,
  ScrollView,
  Switch,
  TouchableOpacity,
  Modal,
  ActivityIndicator,
  StatusBar,
} from 'react-native';

import AsyncStorage from '@react-native-async-storage/async-storage';
import SettingRow from '../components/SettingRow';

const STORAGE_KEY = '@my_settings';

// CẤU HÌNH MẶC ĐỊNH
const DEFAULT_SETTINGS = {
  fullName: 'Nguyễn Anh Quân',
  email: 'nguyenanhquancdcntt@gmail.com',
  language: 'Tiếng Việt',
  fontSize: 16,
  darkMode: false,
  notifications: true,
};

// NGÔN NGỮ
const translations = {
  vi: {
    title: 'CÀI ĐẶT CÁ NHÂN',
    subtitle: 'Quản lý thông tin và tùy chọn ứng dụng',
    personal: '👤 THÔNG TIN CÁ NHÂN',
    name: 'Họ và tên',
    nameDesc: 'Nhập họ tên của bạn',
    email: 'Email',
    emailDesc: 'Địa chỉ email cá nhân',
    display: '🌐 TÙY CHỌN HIỂN THỊ',
    language: 'Ngôn ngữ',
    languageDesc: 'Chọn ngôn ngữ sử dụng',
    font: 'Cỡ chữ',
    fontDesc: 'Điều chỉnh kích thước chữ',
    appearance: '🎨 GIAO DIỆN VÀ THÔNG BÁO',
    dark: 'Chế độ tối',
    darkDesc: 'Chuyển đổi giao diện sáng và tối',
    notification: 'Thông báo',
    notificationDesc: 'Cho phép nhận thông báo từ ứng dụng',
    preview: 'Xem trước cỡ chữ',
    greeting: 'Xin chào! Đây là nội dung xem trước với cỡ chữ',
    reset: '↻  KHÔI PHỤC CÀI ĐẶT MẶC ĐỊNH',
    confirmTitle: 'Xác nhận đặt lại',
    confirmMessage: 'Bạn có chắc chắn muốn khôi phục toàn bộ cài đặt mặc định không?',
    cancel: 'Hủy',
    resetConfirm: 'Đặt lại',
    success: 'Thành công',
    successMessage: 'Đã khôi phục toàn bộ cài đặt mặc định!',
    error: 'Lỗi',
    errorMessage: 'Không thể đặt lại cài đặt.',
    loading: 'Đang tải cài đặt...',
    languageValue: 'Ngôn ngữ',
    noName: 'Chưa nhập họ tên',
    noEmail: 'Chưa nhập email',
    ok: 'Đóng',
  },

  en: {
    title: 'PERSONAL SETTINGS',
    subtitle: 'Manage your information and app preferences',
    personal: '👤 PERSONAL INFORMATION',
    name: 'Full name',
    nameDesc: 'Enter your full name',
    email: 'Email',
    emailDesc: 'Your personal email address',
    display: '🌐 DISPLAY OPTIONS',
    language: 'Language',
    languageDesc: 'Choose your preferred language',
    font: 'Font size',
    fontDesc: 'Adjust text size',
    appearance: '🎨 APPEARANCE AND NOTIFICATIONS',
    dark: 'Dark mode',
    darkDesc: 'Switch between light and dark themes',
    notification: 'Notifications',
    notificationDesc: 'Allow notifications from the application',
    preview: 'Font size preview',
    greeting: 'Hello! This is a preview with font size',
    reset: '↻  RESET TO DEFAULT SETTINGS',
    confirmTitle: 'Confirm reset',
    confirmMessage: 'Are you sure you want to restore all default settings?',
    cancel: 'Cancel',
    resetConfirm: 'Reset',
    success: 'Success',
    successMessage: 'All default settings have been restored!',
    error: 'Error',
    errorMessage: 'Unable to reset settings.',
    loading: 'Loading settings...',
    languageValue: 'Language',
    noName: 'No name entered',
    noEmail: 'No email entered',
    ok: 'Close',
  },
};

export default function SettingsScreen() {
  const [settings, setSettings] = useState({ ...DEFAULT_SETTINGS });
  const [isLoaded, setIsLoaded] = useState(false);

  // Trạng thái hộp thoại khôi phục
  const [showResetModal, setShowResetModal] = useState(false);
  const [resetStatus, setResetStatus] = useState('');

  const dark = settings.darkMode;

  const t = settings.language === 'English'
    ? translations.en
    : translations.vi;

  // MÀU SẮC GIAO DIỆN
  const colors = dark
    ? {
        background: '#121826',
        card: '#1F2937',
        text: '#FFFFFF',
        subText: '#AAB4C3',
        input: '#374151',
        primary: '#60A5FA',
        border: '#374151',
      }
    : {
        background: '#F3F6FB',
        card: '#FFFFFF',
        text: '#1F2937',
        subText: '#6B7280',
        input: '#F3F4F6',
        primary: '#2563EB',
        border: '#E5E7EB',
      };

  // ĐỌC CÀI ĐẶT KHI MỞ ỨNG DỤNG
  useEffect(() => {
    const loadSettings = async () => {
      try {
        const saved = await AsyncStorage.getItem(STORAGE_KEY);

        if (saved) {
          const parsed = JSON.parse(saved);

          setSettings({
            ...DEFAULT_SETTINGS,
            ...parsed,
          });
        }
      } catch (error) {
        console.log('Lỗi đọc dữ liệu:', error);
      } finally {
        setIsLoaded(true);
      }
    };

    loadSettings();
  }, []);

  // CẬP NHẬT VÀ LƯU CÀI ĐẶT
  const updateSetting = async (key, value) => {
    const updated = {
      ...settings,
      [key]: value,
    };

    setSettings(updated);

    try {
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(updated)
      );
    } catch (error) {
      console.log('Lỗi lưu dữ liệu:', error);
    }
  };

  // MỞ HỘP THOẠI XÁC NHẬN
  const resetSettings = () => {
    setResetStatus('');
    setShowResetModal(true);
  };

  // THỰC HIỆN KHÔI PHỤC CÀI ĐẶT
  const confirmReset = async () => {
    try {
      // Ghi cấu hình mặc định vào AsyncStorage
      await AsyncStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(DEFAULT_SETTINGS)
      );

      // Cập nhật lại giao diện
      setSettings({ ...DEFAULT_SETTINGS });

      // Hiển thị thông báo thành công
      setResetStatus('success');
    } catch (error) {
      console.log('Lỗi khôi phục:', error);
      setResetStatus('error');
    }
  };

  // MÀN HÌNH CHỜ
  if (!isLoaded) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={{ marginTop: 12 }}>
          {t.loading}
        </Text>
      </View>
    );
  }

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: colors.background },
      ]}
    >
      <StatusBar
        barStyle={dark ? 'light-content' : 'dark-content'}
        backgroundColor={colors.background}
      />

      <ScrollView
        contentContainerStyle={styles.scrollContent}
        keyboardShouldPersistTaps="handled"
      >
        {/* TIÊU ĐỀ */}
        <View style={styles.header}>
          <Text style={styles.headerIcon}>⚙️</Text>

          <Text
            style={[
              styles.headerTitle,
              { color: colors.text },
            ]}
          >
            {t.title}
          </Text>

          <Text
            style={[
              styles.headerSubtitle,
              { color: colors.subText },
            ]}
          >
            {t.subtitle}
          </Text>
        </View>

        {/* THÔNG TIN CÁ NHÂN */}
        <Text
          style={[
            styles.sectionTitle,
            { color: colors.primary },
          ]}
        >
          {t.personal}
        </Text>

        <View
          style={[
            styles.profileCard,
            { backgroundColor: colors.card },
          ]}
        >
          <Text style={styles.avatar}>👨‍🎓</Text>

          <Text
            style={[
              styles.profileName,
              { color: colors.text },
            ]}
          >
            {settings.fullName || t.noName}
          </Text>

          <Text style={{ color: colors.subText }}>
            {settings.email || t.noEmail}
          </Text>
        </View>

        {/* HỌ VÀ TÊN */}
        <SettingRow
          title={t.name}
          description={t.nameDesc}
          colors={colors}
        >
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: colors.input,
                color: colors.text,
                borderColor: colors.border,
              },
            ]}
            value={settings.fullName}
            onChangeText={(value) =>
              updateSetting('fullName', value)
            }
            placeholder={t.name}
            placeholderTextColor={colors.subText}
          />
        </SettingRow>

        {/* EMAIL */}
        <SettingRow
          title={t.email}
          description={t.emailDesc}
          colors={colors}
        >
          <TextInput
            style={[
              styles.input,
              {
                backgroundColor: colors.input,
                color: colors.text,
                borderColor: colors.border,
              },
            ]}
            value={settings.email}
            onChangeText={(value) =>
              updateSetting('email', value)
            }
            placeholder={t.email}
            placeholderTextColor={colors.subText}
            keyboardType="email-address"
            autoCapitalize="none"
          />
        </SettingRow>

        {/* TÙY CHỌN HIỂN THỊ */}
        <Text
          style={[
            styles.sectionTitle,
            { color: colors.primary },
          ]}
        >
          {t.display}
        </Text>

        {/* NGÔN NGỮ */}
        <SettingRow
          title={t.language}
          description={t.languageDesc}
          colors={colors}
        >
          <View style={styles.optionGroup}>
            {['Tiếng Việt', 'English'].map((language) => (
              <TouchableOpacity
                key={language}
                onPress={() =>
                  updateSetting('language', language)
                }
                style={[
                  styles.optionButton,
                  {
                    backgroundColor:
                      settings.language === language
                        ? colors.primary
                        : colors.input,
                  },
                ]}
              >
                <Text
                  style={{
                    color:
                      settings.language === language
                        ? '#FFFFFF'
                        : colors.text,
                    fontWeight: 'bold',
                    fontSize: 11,
                  }}
                >
                  {language === 'Tiếng Việt' ? 'VI' : 'EN'}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </SettingRow>

        {/* CỠ CHỮ */}
        <SettingRow
          title={t.font}
          description={t.fontDesc}
          colors={colors}
        >
          <View style={styles.optionGroup}>
            {[14, 16, 20].map((size) => (
              <TouchableOpacity
                key={size}
                onPress={() =>
                  updateSetting('fontSize', size)
                }
                style={[
                  styles.optionButton,
                  {
                    backgroundColor:
                      settings.fontSize === size
                        ? colors.primary
                        : colors.input,
                  },
                ]}
              >
                <Text
                  style={{
                    color:
                      settings.fontSize === size
                        ? '#FFFFFF'
                        : colors.text,
                    fontWeight: 'bold',
                  }}
                >
                  {size}
                </Text>
              </TouchableOpacity>
            ))}
          </View>
        </SettingRow>

        {/* GIAO DIỆN VÀ THÔNG BÁO */}
        <Text
          style={[
            styles.sectionTitle,
            { color: colors.primary },
          ]}
        >
          {t.appearance}
        </Text>

        {/* CHẾ ĐỘ TỐI */}
        <SettingRow
          title={t.dark}
          description={t.darkDesc}
          colors={colors}
        >
          <Switch
            value={settings.darkMode}
            onValueChange={(value) =>
              updateSetting('darkMode', value)
            }
            trackColor={{
              false: '#CBD5E1',
              true: '#60A5FA',
            }}
          />
        </SettingRow>

        {/* THÔNG BÁO */}
        <SettingRow
          title={t.notification}
          description={t.notificationDesc}
          colors={colors}
        >
          <Switch
            value={settings.notifications}
            onValueChange={(value) =>
              updateSetting('notifications', value)
            }
            trackColor={{
              false: '#CBD5E1',
              true: '#60A5FA',
            }}
          />
        </SettingRow>

        {/* XEM TRƯỚC CỠ CHỮ */}
        <View
          style={[
            styles.previewCard,
            {
              backgroundColor: colors.card,
              borderColor: colors.border,
            },
          ]}
        >
          <Text
            style={[
              styles.previewTitle,
              { color: colors.text },
            ]}
          >
            {t.preview}
          </Text>

          <Text
            style={{
              color: colors.text,
              fontSize: settings.fontSize,
              marginTop: 10,
            }}
          >
            {t.greeting} {settings.fontSize}.
          </Text>

          <Text
            style={{
              color: colors.subText,
              fontSize: settings.fontSize,
              marginTop: 6,
            }}
          >
            {t.languageValue}: {settings.language}
          </Text>
        </View>

        {/* NÚT KHÔI PHỤC */}
        <TouchableOpacity
          style={styles.resetButton}
          onPress={resetSettings}
          activeOpacity={0.8}
        >
          <Text style={styles.resetText}>
            {t.reset}
          </Text>
        </TouchableOpacity>

        {/* CHÂN TRANG */}
        <Text
          style={[
            styles.footer,
            { color: colors.subText },
          ]}
        >
          SettingsApp © 2026 - Nguyễn Anh Quân
        </Text>
      </ScrollView>

      {/* HỘP THOẠI XÁC NHẬN KHÔI PHỤC */}
      <Modal
        visible={showResetModal}
        transparent={true}
        animationType="fade"
        onRequestClose={() => setShowResetModal(false)}
      >
        <View style={styles.modalOverlay}>
          <View
            style={[
              styles.modalContent,
              { backgroundColor: colors.card },
            ]}
          >
            <Text style={styles.modalIcon}>
              {resetStatus === 'success'
                ? '✅'
                : resetStatus === 'error'
                ? '❌'
                : '⚠️'}
            </Text>

            <Text
              style={[
                styles.modalTitle,
                { color: colors.text },
              ]}
            >
              {resetStatus === 'success'
                ? t.success
                : resetStatus === 'error'
                ? t.error
                : t.confirmTitle}
            </Text>

            <Text
              style={[
                styles.modalMessage,
                { color: colors.subText },
              ]}
            >
              {resetStatus === 'success'
                ? t.successMessage
                : resetStatus === 'error'
                ? t.errorMessage
                : t.confirmMessage}
            </Text>

            {resetStatus === '' ? (
              <View style={styles.modalButtons}>
                <TouchableOpacity
                  style={[
                    styles.modalButton,
                    styles.cancelButton,
                  ]}
                  onPress={() => setShowResetModal(false)}
                >
                  <Text style={styles.modalButtonText}>
                    {t.cancel}
                  </Text>
                </TouchableOpacity>

                <TouchableOpacity
                  style={[
                    styles.modalButton,
                    styles.confirmButton,
                  ]}
                  onPress={confirmReset}
                >
                  <Text style={styles.modalButtonText}>
                    {t.resetConfirm}
                  </Text>
                </TouchableOpacity>
              </View>
            ) : (
              <TouchableOpacity
                style={[
                  styles.modalButton,
                  styles.confirmButton,
                ]}
                onPress={() => setShowResetModal(false)}
              >
                <Text style={styles.modalButtonText}>
                  {t.ok}
                </Text>
              </TouchableOpacity>
            )}
          </View>
        </View>
      </Modal>
    </View>
  );
}

// STYLE
const styles = StyleSheet.create({
  container: {
    flex: 1,
  },

  scrollContent: {
    padding: 18,
    paddingBottom: 35,
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },

  header: {
    alignItems: 'center',
    paddingTop: 25,
    paddingBottom: 25,
  },

  headerIcon: {
    fontSize: 45,
    marginBottom: 10,
  },

  headerTitle: {
    fontSize: 23,
    fontWeight: 'bold',
  },

  headerSubtitle: {
    fontSize: 13,
    marginTop: 7,
    textAlign: 'center',
  },

  sectionTitle: {
    fontSize: 13,
    fontWeight: 'bold',
    marginTop: 12,
    marginBottom: 12,
  },

  profileCard: {
    borderRadius: 16,
    padding: 18,
    alignItems: 'center',
    marginBottom: 15,
    elevation: 2,
  },

  avatar: {
    fontSize: 42,
    marginBottom: 8,
  },

  profileName: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 5,
  },

  input: {
    width: 145,
    height: 40,
    borderRadius: 8,
    paddingHorizontal: 9,
    borderWidth: 1,
    fontSize: 12,
  },

  optionGroup: {
    flexDirection: 'row',
    gap: 6,
  },

  optionButton: {
    minWidth: 36,
    height: 34,
    paddingHorizontal: 7,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },

  previewCard: {
    padding: 16,
    borderRadius: 14,
    borderWidth: 1,
    marginTop: 5,
    marginBottom: 18,
  },

  previewTitle: {
    fontWeight: 'bold',
    fontSize: 15,
  },

  resetButton: {
    backgroundColor: '#DC2626',
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
  },

  resetText: {
    color: '#FFFFFF',
    fontSize: 13,
    fontWeight: 'bold',
  },

  footer: {
    textAlign: 'center',
    fontSize: 11,
    marginTop: 22,
  },

  // STYLE HỘP THOẠI
  modalOverlay: {
    flex: 1,
    backgroundColor: 'rgba(0,0,0,0.55)',
    justifyContent: 'center',
    alignItems: 'center',
    padding: 25,
  },

  modalContent: {
    width: '100%',
    maxWidth: 350,
    padding: 24,
    borderRadius: 18,
    alignItems: 'center',
    elevation: 8,
  },

  modalIcon: {
    fontSize: 42,
    marginBottom: 12,
  },

  modalTitle: {
    fontSize: 19,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  modalMessage: {
    fontSize: 14,
    textAlign: 'center',
    lineHeight: 21,
    marginBottom: 22,
  },

  modalButtons: {
    flexDirection: 'row',
    gap: 12,
    width: '100%',
  },

  modalButton: {
    flex: 1,
    padding: 13,
    borderRadius: 10,
    alignItems: 'center',
  },

  cancelButton: {
    backgroundColor: '#64748B',
  },

  confirmButton: {
    backgroundColor: '#DC2626',
  },

  modalButtonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 14,
  },
});
