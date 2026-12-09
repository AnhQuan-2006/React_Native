
import React, { useEffect, useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
  ActivityIndicator,
  Platform,
} from 'react-native';

import {
  initDatabase,
  getClasses,
  addClass,
  updateClass,
  deleteClass,
  getStudents,
  addStudent,
  updateStudent,
  deleteStudent,
  getStatistics,
} from './database/database';

import StudentItem from './components/StudentItem';
import StudentForm from './components/StudentForm';
import ClassManager from './components/ClassManager';
import Statistics from './components/Statistics';

// Hiển thị thông báo trên Web và Android
const showMessage = (title, message) => {
  if (Platform.OS === 'web') {
    if (typeof globalThis.alert === 'function') {
      globalThis.alert(title + '\n\n' + message);
    }
  } else {
    Alert.alert(title, message);
  }
};

// Hộp thoại xác nhận xóa
const askConfirm = (title, message, onConfirm) => {
  if (Platform.OS === 'web') {
    if (
      typeof globalThis.confirm === 'function' &&
      globalThis.confirm(title + '\n\n' + message)
    ) {
      onConfirm();
    }
  } else {
    Alert.alert(title, message, [
      {
        text: 'Hủy',
        style: 'cancel',
      },
      {
        text: 'Xóa',
        style: 'destructive',
        onPress: onConfirm,
      },
    ]);
  }
};

export default function App() {
  const [ready, setReady] = useState(false);
  const [tab, setTab] = useState('students');

  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);
  const [statistics, setStatistics] = useState([]);

  const [search, setSearch] = useState('');
  const [filterClass, setFilterClass] = useState('all');
  const [sort, setSort] = useState('name');

  const [formVisible, setFormVisible] = useState(false);
  const [editingStudent, setEditingStudent] = useState(null);
  const [saving, setSaving] = useState(false);

  // Khởi tạo cơ sở dữ liệu
  useEffect(() => {
    let active = true;

    const initialize = async () => {
      try {
        await initDatabase();

        const classData = await getClasses();

        const studentData = await getStudents({
          search: '',
          classId: 'all',
          sort: 'name',
        });

        const statsData = await getStatistics();

        if (active) {
          setClasses(classData);
          setStudents(studentData);
          setStatistics(statsData);
          setReady(true);
        }
      } catch (error) {
        if (active) {
          showMessage(
            'Lỗi cơ sở dữ liệu',
            error.message || 'Không thể khởi tạo dữ liệu.'
          );
        }
      }
    };

    initialize();

    return () => {
      active = false;
    };
  }, []);

  // Tìm kiếm, lọc và sắp xếp sinh viên
  useEffect(() => {
    if (!ready) return;

    let active = true;

    const loadStudents = async () => {
      try {
        const data = await getStudents({
          search,
          classId: filterClass,
          sort,
        });

        if (active) {
          setStudents(data);
        }
      } catch (error) {
        if (active) {
          showMessage('Lỗi tải sinh viên', error.message);
        }
      }
    };

    loadStudents();

    return () => {
      active = false;
    };
  }, [search, filterClass, sort, ready]);

  // Tải lại dữ liệu sau khi thêm, sửa hoặc xóa
  const refreshAll = async () => {
    const classData = await getClasses();

    const studentData = await getStudents({
      search,
      classId: filterClass,
      sort,
    });

    const statsData = await getStatistics();

    setClasses(classData);
    setStudents(studentData);
    setStatistics(statsData);
  };

  // Kiểm tra dữ liệu sinh viên
  const validateStudent = (student) => {
    if (!student.code || !student.code.trim()) {
      showMessage('Thông báo', 'Vui lòng nhập mã sinh viên.');
      return false;
    }

    if (!student.fullname || !student.fullname.trim()) {
      showMessage('Thông báo', 'Vui lòng nhập họ và tên.');
      return false;
    }

    if (!student.email || !student.email.trim()) {
      showMessage('Thông báo', 'Vui lòng nhập email.');
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(student.email.trim())) {
      showMessage('Thông báo', 'Email không hợp lệ.');
      return false;
    }

    if (
      student.score === '' ||
      student.score === undefined ||
      student.score === null
    ) {
      showMessage('Thông báo', 'Vui lòng nhập điểm.');
      return false;
    }

    const score = Number(student.score);

    if (!Number.isFinite(score) || score < 0 || score > 10) {
      showMessage(
        'Thông báo',
        'Điểm phải nằm trong khoảng từ 0 đến 10.'
      );
      return false;
    }

    if (!student.class_id) {
      showMessage('Thông báo', 'Vui lòng chọn lớp.');
      return false;
    }

    return true;
  };

  // Mở biểu mẫu thêm sinh viên
  const openAddForm = () => {
    setEditingStudent(null);
    setFormVisible(true);
  };

  // Mở biểu mẫu sửa đúng sinh viên được chọn
  const openEditForm = (student) => {
    if (!student || !student.id) {
      showMessage('Lỗi', 'Không tìm thấy thông tin sinh viên.');
      return;
    }

    setEditingStudent(student);
    setFormVisible(true);
  };

  // Thêm hoặc cập nhật sinh viên
  const saveStudent = async (student) => {
    if (saving) return;

    if (!validateStudent(student)) return;

    setSaving(true);

    try {
      const studentData = {
        code: student.code.trim(),
        fullname: student.fullname.trim(),
        email: student.email.trim(),
        phone: student.phone ? student.phone.trim() : '',
        score: Number(student.score),
        class_id: Number(student.class_id),
      };

      if (editingStudent) {
        await updateStudent(editingStudent.id, studentData);

        showMessage(
          'Thành công',
          'Cập nhật sinh viên thành công.'
        );
      } else {
        await addStudent(studentData);

        showMessage(
          'Thành công',
          'Thêm sinh viên thành công.'
        );
      }

      setFormVisible(false);
      setEditingStudent(null);

      await refreshAll();
    } catch (error) {
      const message = error.message || String(error);

      if (message.toLowerCase().includes('unique')) {
        showMessage(
          'Lỗi',
          'Mã sinh viên đã tồn tại. Vui lòng nhập mã khác.'
        );
      } else {
        showMessage('Lỗi lưu sinh viên', message);
      }
    } finally {
      setSaving(false);
    }
  };

  // Xóa sinh viên được chọn
  const confirmDeleteStudent = (student) => {
    if (!student || !student.id) {
      showMessage('Lỗi', 'Không tìm thấy sinh viên cần xóa.');
      return;
    }

    askConfirm(
      'Xác nhận xóa',
      `Bạn có chắc muốn xóa sinh viên ${student.fullname}?`,
      async () => {
        try {
          await deleteStudent(student.id);
          await refreshAll();

          showMessage('Thành công', 'Đã xóa sinh viên.');
        } catch (error) {
          showMessage(
            'Lỗi xóa sinh viên',
            error.message || String(error)
          );
        }
      }
    );
  };

  // Thêm lớp học
  const handleAddClass = async (name) => {
    if (!name || !name.trim()) {
      showMessage('Thông báo', 'Vui lòng nhập tên lớp.');
      return;
    }

    try {
      await addClass(name.trim());
      await refreshAll();

      showMessage('Thành công', 'Thêm lớp học thành công.');
    } catch (error) {
      showMessage('Lỗi', error.message || String(error));
    }
  };

  // Cập nhật lớp học
  const handleEditClass = async (classItem, newName) => {
    const classId =
      typeof classItem === 'object'
        ? classItem.id
        : classItem;

    if (!newName || !newName.trim()) {
      showMessage('Thông báo', 'Vui lòng nhập tên lớp.');
      return;
    }

    try {
      await updateClass(classId, newName.trim());
      await refreshAll();

      showMessage(
        'Thành công',
        'Cập nhật lớp học thành công.'
      );
    } catch (error) {
      showMessage('Lỗi', error.message || String(error));
    }
  };

  // Xóa lớp học
  const confirmDeleteClass = (classItem) => {
    if (!classItem || !classItem.id) return;

    askConfirm(
      'Xác nhận xóa',
      `Bạn có chắc muốn xóa lớp ${classItem.name}? Các sinh viên thuộc lớp này cũng sẽ bị xóa.`,
      async () => {
        try {
          await deleteClass(classItem.id);
          await refreshAll();

          showMessage('Thành công', 'Đã xóa lớp học.');
        } catch (error) {
          showMessage('Lỗi', error.message || String(error));
        }
      }
    );
  };

  // Màn hình tải dữ liệu
  if (!ready) {
    return (
      <View style={styles.loading}>
        <ActivityIndicator size="large" color="#2878D0" />
        <Text style={styles.loadingText}>
          Đang tải dữ liệu...
        </Text>
      </View>
    );
  }

  return (
    <View style={styles.container}>
      {/* Tiêu đề */}
      <View style={styles.header}>
        <Text style={styles.headerTitle}>
          STUDENT MANAGER
        </Text>

        <Text style={styles.headerSubtitle}>
          Quản lý thông tin sinh viên
        </Text>
      </View>

      {/* Các tab chức năng */}
      <View style={styles.tabContainer}>
        <TouchableOpacity
          style={[
            styles.tabButton,
            tab === 'students' && styles.activeTab,
          ]}
          onPress={() => setTab('students')}
        >
          <Text
            style={[
              styles.tabText,
              tab === 'students' && styles.activeTabText,
            ]}
          >
            Sinh viên
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tabButton,
            tab === 'classes' && styles.activeTab,
          ]}
          onPress={() => setTab('classes')}
        >
          <Text
            style={[
              styles.tabText,
              tab === 'classes' && styles.activeTabText,
            ]}
          >
            Lớp học
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[
            styles.tabButton,
            tab === 'statistics' && styles.activeTab,
          ]}
          onPress={() => setTab('statistics')}
        >
          <Text
            style={[
              styles.tabText,
              tab === 'statistics' && styles.activeTabText,
            ]}
          >
            Thống kê
          </Text>
        </TouchableOpacity>
      </View>

      {/* Tab sinh viên */}
      {tab === 'students' && (
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>
            Danh sách sinh viên
          </Text>

          <TextInput
            style={styles.searchInput}
            placeholder="Tìm theo mã hoặc họ tên..."
            value={search}
            onChangeText={setSearch}
          />

          {/* Lọc theo lớp */}
          <View style={styles.filterContainer}>
            <Text style={styles.filterLabel}>
              Lọc theo lớp:
            </Text>

            <ScrollView
              horizontal
              showsHorizontalScrollIndicator={false}
            >
              <TouchableOpacity
                style={[
                  styles.filterButton,
                  filterClass === 'all' && styles.activeFilter,
                ]}
                onPress={() => setFilterClass('all')}
              >
                <Text
                  style={[
                    styles.filterText,
                    filterClass === 'all' &&
                      styles.activeFilterText,
                  ]}
                >
                  Tất cả
                </Text>
              </TouchableOpacity>

              {classes.map((item) => (
                <TouchableOpacity
                  key={item.id}
                  style={[
                    styles.filterButton,
                    String(filterClass) === String(item.id) &&
                      styles.activeFilter,
                  ]}
                  onPress={() => setFilterClass(String(item.id))}
                >
                  <Text
                    style={[
                      styles.filterText,
                      String(filterClass) === String(item.id) &&
                        styles.activeFilterText,
                    ]}
                  >
                    {item.name}
                  </Text>
                </TouchableOpacity>
              ))}
            </ScrollView>
          </View>

          {/* Sắp xếp */}
          <View style={styles.sortContainer}>
            <Text style={styles.filterLabel}>
              Sắp xếp:
            </Text>

            <TouchableOpacity
              style={[
                styles.sortButton,
                sort === 'name' && styles.activeSort,
              ]}
              onPress={() => setSort('name')}
            >
              <Text
                style={[
                  styles.sortText,
                  sort === 'name' && styles.activeSortText,
                ]}
              >
                Họ tên
              </Text>
            </TouchableOpacity>

            <TouchableOpacity
              style={[
                styles.sortButton,
                sort === 'score' && styles.activeSort,
              ]}
              onPress={() => setSort('score')}
            >
              <Text
                style={[
                  styles.sortText,
                  sort === 'score' && styles.activeSortText,
                ]}
              >
                Điểm
              </Text>
            </TouchableOpacity>
          </View>

          {/* Thêm sinh viên */}
          <TouchableOpacity
            style={styles.addButton}
            onPress={openAddForm}
          >
            <Text style={styles.addButtonText}>
              + Thêm sinh viên
            </Text>
          </TouchableOpacity>

          <Text style={styles.totalText}>
            Tổng số: {students.length} sinh viên
          </Text>

          {/* Danh sách sinh viên */}
          <ScrollView
            style={styles.studentList}
            showsVerticalScrollIndicator={true}
            persistentScrollbar={true}
            contentContainerStyle={{ paddingBottom: 25 }}
          >
            {students.length > 0 ? (
              students.map((student) => (
                <StudentItem
                  key={student.id}
                  student={student}

                  // QUAN TRỌNG: Truyền đúng sinh viên được chọn
                  onEdit={() => openEditForm(student)}
                  onDelete={() => confirmDeleteStudent(student)}
                />
              ))
            ) : (
              <Text style={styles.emptyText}>
                Không tìm thấy sinh viên.
              </Text>
            )}
          </ScrollView>
        </View>
      )}

      {/* Tab lớp học */}
      {tab === 'classes' && (
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>
            Quản lý lớp học
          </Text>

          <ClassManager
            classes={classes}
            onAdd={handleAddClass}
            onEdit={handleEditClass}
            onDelete={confirmDeleteClass}
          />
        </View>
      )}

      {/* Tab thống kê */}
      {tab === 'statistics' && (
        <View style={styles.content}>
          <Text style={styles.sectionTitle}>
            Thống kê sinh viên
          </Text>

          <Statistics data={statistics} />
        </View>
      )}

      {/* Biểu mẫu thêm và sửa sinh viên */}
      {formVisible && (
        <View style={styles.formOverlay}>
          <View style={styles.formContainer}>
            <StudentForm
              classes={classes}
              initial={editingStudent}
              onSave={saveStudent}
              onCancel={() => {
                setFormVisible(false);
                setEditingStudent(null);
              }}
            />

            {saving && (
              <View style={styles.savingOverlay}>
                <ActivityIndicator
                  size="small"
                  color="#087E62"
                />
                <Text style={styles.savingText}>
                  Đang lưu dữ liệu...
                </Text>
              </View>
            )}
          </View>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F3F6FA',
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F3F6FA',
  },

  loadingText: {
    marginTop: 12,
    fontSize: 16,
    color: '#555',
  },

  header: {
    backgroundColor: '#2878D0',
    paddingTop: 45,
    paddingBottom: 20,
    paddingHorizontal: 20,
  },

  headerTitle: {
    fontSize: 23,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textAlign: 'center',
  },

  headerSubtitle: {
    fontSize: 14,
    color: '#EAF3FF',
    textAlign: 'center',
    marginTop: 5,
  },

  tabContainer: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    paddingHorizontal: 8,
    paddingVertical: 8,
  },

  tabButton: {
    flex: 1,
    paddingVertical: 12,
    alignItems: 'center',
    borderRadius: 8,
  },

  activeTab: {
    backgroundColor: '#2878D0',
  },

  tabText: {
    color: '#555555',
    fontWeight: '600',
  },

  activeTabText: {
    color: '#FFFFFF',
  },

  content: {
    flex: 1,
    padding: 15,
  },

  sectionTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#263238',
    marginBottom: 15,
  },

  searchInput: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE3EA',
    borderRadius: 8,
    paddingHorizontal: 12,
    paddingVertical: 11,
    marginBottom: 12,
    fontSize: 14,
  },

  filterContainer: {
    marginBottom: 12,
  },

  filterLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: '#444444',
    marginBottom: 7,
  },

  filterButton: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#DCE3EA',
    borderRadius: 20,
    paddingHorizontal: 14,
    paddingVertical: 8,
    marginRight: 8,
  },

  activeFilter: {
    backgroundColor: '#2878D0',
    borderColor: '#2878D0',
  },

  filterText: {
    color: '#444444',
    fontSize: 13,
  },

  activeFilterText: {
    color: '#FFFFFF',
  },

  sortContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 12,
  },

  sortButton: {
    borderWidth: 1,
    borderColor: '#DCE3EA',
    borderRadius: 6,
    paddingHorizontal: 14,
    paddingVertical: 7,
    marginLeft: 8,
    backgroundColor: '#FFFFFF',
  },

  activeSort: {
    backgroundColor: '#2878D0',
    borderColor: '#2878D0',
  },

  sortText: {
    fontSize: 13,
    color: '#444444',
  },

  activeSortText: {
    color: '#FFFFFF',
  },

  addButton: {
    backgroundColor: '#20A56B',
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 12,
  },

  addButtonText: {
    color: '#FFFFFF',
    fontSize: 15,
    fontWeight: 'bold',
  },

  totalText: {
    fontSize: 14,
    color: '#555555',
    marginBottom: 8,
  },

  studentList: {
    flex: 1,
  },

  emptyText: {
    textAlign: 'center',
    color: '#888888',
    marginTop: 30,
    fontSize: 15,
  },

  formOverlay: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    bottom: 0,
    backgroundColor: 'rgba(0,0,0,0.45)',
    justifyContent: 'center',
    padding: 15,
  },

  formContainer: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 15,
    maxHeight: '90%',
  },

  savingOverlay: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 8,
  },

  savingText: {
    marginLeft: 8,
    color: '#087E62',
  },
});
