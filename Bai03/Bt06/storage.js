
import AsyncStorage from '@react-native-async-storage/async-storage';

const NOTES_KEY = 'OFFLINE_NOTES';
const DRAFT_KEY = 'OFFLINE_NOTE_DRAFT';

// Lưu danh sách ghi chú
export const saveNotes = async (notes) => {
  try {
    await AsyncStorage.setItem(
      NOTES_KEY,
      JSON.stringify(notes)
    );
  } catch (error) {
    console.log('Lỗi lưu ghi chú:', error);
  }
};

// Đọc danh sách ghi chú
export const loadNotes = async () => {
  try {
    const data = await AsyncStorage.getItem(NOTES_KEY);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.log('Lỗi đọc ghi chú:', error);
    return [];
  }
};

// Lưu bản nháp
export const saveDraft = async (draft) => {
  try {
    await AsyncStorage.setItem(
      DRAFT_KEY,
      JSON.stringify(draft)
    );
  } catch (error) {
    console.log('Lỗi lưu bản nháp:', error);
  }
};

// Đọc bản nháp
export const loadDraft = async () => {
  try {
    const data = await AsyncStorage.getItem(DRAFT_KEY);
    return data ? JSON.parse(data) : null;
  } catch (error) {
    console.log('Lỗi đọc bản nháp:', error);
    return null;
  }
};

// Xóa bản nháp sau khi lưu ghi chú
export const clearDraft = async () => {
  try {
    await AsyncStorage.removeItem(DRAFT_KEY);
  } catch (error) {
    console.log('Lỗi xóa bản nháp:', error);
  }
};
