import AsyncStorage from '@react-native-async-storage/async-storage';

const NOTES_KEY = 'notes';
const BACKUP_KEY = 'notes_backup';

// Đọc danh sách ghi chú
export async function loadNotes() {
  try {
    const content = await AsyncStorage.getItem(NOTES_KEY);

    if (content === null) {
      await AsyncStorage.setItem(NOTES_KEY, JSON.stringify([]));
      return [];
    }

    const data = JSON.parse(content);

    if (!Array.isArray(data)) {
      throw new Error('Dữ liệu ghi chú không hợp lệ');
    }

    return data;
  } catch (error) {
    console.log('Lỗi đọc dữ liệu:', error);
    return [];
  }
}

// Lưu danh sách ghi chú
export async function saveNotes(notes) {
  try {
    await AsyncStorage.setItem(
      NOTES_KEY,
      JSON.stringify(notes)
    );

    return true;
  } catch (error) {
    console.log('Lỗi lưu dữ liệu:', error);
    return false;
  }
}

// Sao lưu ghi chú
export async function backupNotes(notes) {
  try {
    await AsyncStorage.setItem(
      BACKUP_KEY,
      JSON.stringify(notes)
    );

    return true;
  } catch (error) {
    console.log('Lỗi sao lưu:', error);
    return false;
  }
}

// Khôi phục ghi chú
export async function restoreNotes() {
  try {
    const content = await AsyncStorage.getItem(BACKUP_KEY);

    if (content === null) {
      return null;
    }

    const data = JSON.parse(content);

    if (!Array.isArray(data)) {
      return null;
    }

    const saved = await saveNotes(data);

    return saved ? data : null;
  } catch (error) {
    console.log('Lỗi khôi phục:', error);
    return null;
  }
}
