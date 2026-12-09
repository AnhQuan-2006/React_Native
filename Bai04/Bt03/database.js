
import { Platform } from 'react-native';
import * as SQLite from 'expo-sqlite';

// ==========================================
// 1. DỮ LIỆU BAN ĐẦU
// ==========================================

const SEED_VERSION = '2';

const initialClasses = [
  { id: 1, name: 'CĐ-CNTT18A' },
  { id: 2, name: 'CĐ-CNTT18B' },
  { id: 3, name: 'CĐ-CNTT18C' },
];

const initialStudents = [
  ['SV001', 'Nguyễn Anh Quân', 'quan01@gmail.com', '0901000001', 8.5, 1],
  ['SV002', 'Lê Bảo Phúc Khang', 'khang@gmail.com', '0901000002', 7.5, 1],
  ['SV003', 'Lê Bảo Nghĩa', 'nghia@gmail.com', '0901000003', 9.0, 1],
  ['SV004', 'Nguyễn Thị Trúc Linh', 'linh@gmail.com', '0901000004', 8.0, 1],
  ['SV005', 'Lê Thị Mỹ Duyễn', 'duyent@gmail.com', '0901000005', 6.5, 1],
  ['SV006', 'Nguyễn Đức Cường', 'cuong@gmail.com', '0901000006', 9.2, 1],
  ['SV007', 'Trần Quang Huy', 'huy@gmail.com', '0901000007', 7.0, 1],

  ['SV008', 'Huỳnh Thanh Tùng', 'tung@gmail.com', '0901000008', 8.8, 2],
  ['SV009', 'Nguyễn Thành Danh', 'danh@gmail.com', '0901000009', 7.8, 2],
  ['SV010', 'Trần Quốc Huy', 'huytran@gmail.com', '0901000010', 6.8, 2],
  ['SV011', 'Võ Kim Trúc', 'Truc@gmail.com', '0901000011', 9.1, 2],
  ['SV012', 'Lê Hoàng Anh Tiên', 'tien@gmail.com', '0901000012', 8.2, 2],
  ['SV013', 'Phạm Hoàng Hải', 'hai@gmail.com', '0901000013', 7.4, 2],
  ['SV014', 'Lâm Minh Khang', 'khangLam@gmail.com', '0901000014', 8.6, 2],

  ['SV015', 'Võ Duy Anh', 'Anh@gmail.com', '0901000015', 9.3, 3],
  ['SV016', 'Đỗ Chí Đức', 'Duc@gmail.com', '0901000016', 7.1, 3],
  ['SV017', 'Nguyễn Hoàng Hải', 'hainguyen@gmail.com', '0901000017', 8.4, 3],
  ['SV018', 'Võ Thanh Hoài', 'hoai@gmail.com', '0901000018', 6.9, 3],
  ['SV019', 'Đỗ Chí Đức', 'duc@gmail.com', '0901000019', 8.0, 3],
  ['SV020', 'Hà Văn Sâm', 'sam@gmail.com', '0901000020', 9.5, 3],
  ['SV021', 'Võ Thành Phúc', 'phuc@gmail.com', '0901000021', 7.7, 3],
];

// ==========================================
// 2. BIẾN DATABASE
// ==========================================

let db = null;

const STORAGE_KEY = 'student_manager_data';

// ==========================================
// 3. XỬ LÝ DỮ LIỆU WEB
// ==========================================

function createInitialData() {
  return {
    version: SEED_VERSION,
    classes: initialClasses.map(item => ({ ...item })),
    students: initialStudents.map((item, index) => ({
      id: index + 1,
      code: item[0],
      fullname: item[1],
      email: item[2],
      phone: item[3],
      score: item[4],
      class_id: item[5],
    })),
    nextClassId: 4,
    nextStudentId: 22,
  };
}

function getWebData() {
  const saved = localStorage.getItem(STORAGE_KEY);

  if (!saved) {
    const data = createInitialData();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return data;
  }

  let data;

  try {
    data = JSON.parse(saved);
  } catch (error) {
    data = null;
  }

  if (!data || data.version !== SEED_VERSION) {
    data = createInitialData();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  }

  return data;
}

function saveWebData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

function checkDuplicateCode(code, excludeId = null) {
  const data = getWebData();

  const duplicate = data.students.find(
    item =>
      item.code.toLowerCase() === code.toLowerCase() &&
      item.id !== excludeId
  );

  if (duplicate) {
    throw new Error('UNIQUE constraint failed: students.code');
  }
}

// ==========================================
// 4. KHỞI TẠO DATABASE
// ==========================================

export async function initDatabase() {
  // Chạy trên Web
  if (Platform.OS === 'web') {
    getWebData();
    return true;
  }

  // Chạy trên Android
  db = await SQLite.openDatabaseAsync('student_manager.db');

  await db.execAsync(`
    PRAGMA foreign_keys = ON;

    CREATE TABLE IF NOT EXISTS classes (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL UNIQUE
    );

    CREATE TABLE IF NOT EXISTS students (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      class_id INTEGER NOT NULL,
      code TEXT NOT NULL UNIQUE,
      fullname TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      score REAL NOT NULL,
      FOREIGN KEY (class_id)
        REFERENCES classes(id)
        ON DELETE CASCADE
    );

    CREATE TABLE IF NOT EXISTS app_metadata (
      key TEXT PRIMARY KEY,
      value TEXT
    );
  `);

  const versionRow = await db.getFirstAsync(
    'SELECT value FROM app_metadata WHERE key = ?',
    ['seed_version']
  );

  // Nạp lại dữ liệu mẫu khi phiên bản thay đổi
  if (!versionRow || versionRow.value !== SEED_VERSION) {
    await db.runAsync('DELETE FROM students');
    await db.runAsync('DELETE FROM classes');

    for (const item of initialClasses) {
      await db.runAsync(
        'INSERT INTO classes (id, name) VALUES (?, ?)',
        [item.id, item.name]
      );
    }

    for (const item of initialStudents) {
      await db.runAsync(
        `INSERT INTO students
        (code, fullname, email, phone, score, class_id)
        VALUES (?, ?, ?, ?, ?, ?)`,
        item
      );
    }

    await db.runAsync(
      `INSERT OR REPLACE INTO app_metadata (key, value)
       VALUES (?, ?)`,
      ['seed_version', SEED_VERSION]
    );
  }

  return true;
}

// ==========================================
// 5. QUẢN LÝ LỚP HỌC
// ==========================================

export async function getClasses() {
  if (Platform.OS === 'web') {
    return getWebData().classes;
  }

  return await db.getAllAsync(
    'SELECT * FROM classes ORDER BY name ASC'
  );
}

export async function addClass(name) {
  if (!name || !name.trim()) {
    throw new Error('Tên lớp không được để trống.');
  }

  if (Platform.OS === 'web') {
    const data = getWebData();

    const duplicate = data.classes.find(
      item => item.name.toLowerCase() === name.trim().toLowerCase()
    );

    if (duplicate) {
      throw new Error('Tên lớp đã tồn tại.');
    }

    data.classes.push({
      id: data.nextClassId++,
      name: name.trim(),
    });

    saveWebData(data);
    return true;
  }

  await db.runAsync(
    'INSERT INTO classes (name) VALUES (?)',
    [name.trim()]
  );

  return true;
}

export async function updateClass(id, name) {
  if (!name || !name.trim()) {
    throw new Error('Tên lớp không được để trống.');
  }

  if (Platform.OS === 'web') {
    const data = getWebData();

    const duplicate = data.classes.find(
      item =>
        item.name.toLowerCase() === name.trim().toLowerCase() &&
        item.id !== Number(id)
    );

    if (duplicate) {
      throw new Error('Tên lớp đã tồn tại.');
    }

    const item = data.classes.find(
      item => item.id === Number(id)
    );

    if (!item) {
      throw new Error('Không tìm thấy lớp học.');
    }

    item.name = name.trim();
    saveWebData(data);
    return true;
  }

  await db.runAsync(
    'UPDATE classes SET name = ? WHERE id = ?',
    [name.trim(), id]
  );

  return true;
}

export async function deleteClass(id) {
  if (Platform.OS === 'web') {
    const data = getWebData();

    data.classes = data.classes.filter(
      item => item.id !== Number(id)
    );

    data.students = data.students.filter(
      item => item.class_id !== Number(id)
    );

    saveWebData(data);
    return true;
  }

  await db.runAsync(
    'DELETE FROM classes WHERE id = ?',
    [id]
  );

  return true;
}

// ==========================================
// 6. QUẢN LÝ SINH VIÊN
// ==========================================

export async function getStudents(options = {}) {
  const {
    search = '',
    classId = 'all',
    sort = 'name',
  } = options;

  if (Platform.OS === 'web') {
    const data = getWebData();

    let result = data.students.map(student => {
      const classItem = data.classes.find(
        item => item.id === student.class_id
      );

      return {
        ...student,
        class_name: classItem ? classItem.name : '',
      };
    });

    // Tìm theo mã hoặc họ tên
    if (search.trim()) {
      const keyword = search.trim().toLowerCase();

      result = result.filter(student =>
        student.code.toLowerCase().includes(keyword) ||
        student.fullname.toLowerCase().includes(keyword)
      );
    }

    // Lọc theo lớp
    if (classId !== 'all') {
      result = result.filter(
        student => student.class_id === Number(classId)
      );
    }

    // Sắp xếp
    if (sort === 'score') {
      result.sort((a, b) => b.score - a.score);
    } else {
      result.sort((a, b) =>
        a.fullname.localeCompare(b.fullname, 'vi')
      );
    }

    return result;
  }

  let sql = `
    SELECT students.*, classes.name AS class_name
    FROM students
    LEFT JOIN classes ON students.class_id = classes.id
    WHERE 1 = 1
  `;

  const params = [];

  if (search.trim()) {
    sql += ' AND (students.code LIKE ? OR students.fullname LIKE ?)';
    params.push(`%${search.trim()}%`, `%${search.trim()}%`);
  }

  if (classId !== 'all') {
    sql += ' AND students.class_id = ?';
    params.push(Number(classId));
  }

  if (sort === 'score') {
    sql += ' ORDER BY students.score DESC';
  } else {
    sql += ' ORDER BY students.fullname COLLATE NOCASE ASC';
  }

  return await db.getAllAsync(sql, params);
}

export async function addStudent(student) {
  if (Platform.OS === 'web') {
    const data = getWebData();

    checkDuplicateCode(student.code);

    const classExists = data.classes.some(
      item => item.id === Number(student.class_id)
    );

    if (!classExists) {
      throw new Error('Lớp học không tồn tại.');
    }

    data.students.push({
      id: data.nextStudentId++,
      code: student.code.trim(),
      fullname: student.fullname.trim(),
      email: student.email.trim(),
      phone: student.phone || '',
      score: Number(student.score),
      class_id: Number(student.class_id),
    });

    saveWebData(data);
    return true;
  }

  await db.runAsync(
    `INSERT INTO students
    (code, fullname, email, phone, score, class_id)
    VALUES (?, ?, ?, ?, ?, ?)`,
    [
      student.code.trim(),
      student.fullname.trim(),
      student.email.trim(),
      student.phone || '',
      Number(student.score),
      Number(student.class_id),
    ]
  );

  return true;
}

export async function updateStudent(id, student) {
  if (Platform.OS === 'web') {
    const data = getWebData();

    checkDuplicateCode(student.code, Number(id));

    const item = data.students.find(
      item => item.id === Number(id)
    );

    if (!item) {
      throw new Error('Không tìm thấy sinh viên.');
    }

    const classExists = data.classes.some(
      classItem => classItem.id === Number(student.class_id)
    );

    if (!classExists) {
      throw new Error('Lớp học không tồn tại.');
    }

    item.code = student.code.trim();
    item.fullname = student.fullname.trim();
    item.email = student.email.trim();
    item.phone = student.phone || '';
    item.score = Number(student.score);
    item.class_id = Number(student.class_id);

    saveWebData(data);
    return true;
  }

  await db.runAsync(
    `UPDATE students
     SET code = ?, fullname = ?, email = ?,
         phone = ?, score = ?, class_id = ?
     WHERE id = ?`,
    [
      student.code.trim(),
      student.fullname.trim(),
      student.email.trim(),
      student.phone || '',
      Number(student.score),
      Number(student.class_id),
      id,
    ]
  );

  return true;
}

export async function deleteStudent(id) {
  if (Platform.OS === 'web') {
    const data = getWebData();

    data.students = data.students.filter(
      item => item.id !== Number(id)
    );

    saveWebData(data);
    return true;
  }

  await db.runAsync(
    'DELETE FROM students WHERE id = ?',
    [id]
  );

  return true;
}

// ==========================================
// 7. THỐNG KÊ SINH VIÊN THEO LỚP
// ==========================================

export async function getStatistics() {
  if (Platform.OS === 'web') {
    const data = getWebData();

    return data.classes.map(classItem => {
      const classStudents = data.students.filter(
        student => student.class_id === classItem.id
      );

      const total = classStudents.length;

      const average = total > 0
        ? classStudents.reduce(
            (sum, student) => sum + Number(student.score),
            0
          ) / total
        : 0;

      return {
        class_id: classItem.id,
        class_name: classItem.name,
        student_count: total,
        total_students: total,
        average_score: Number(average.toFixed(2)),
      };
    });
  }

  return await db.getAllAsync(`
    SELECT
      classes.id AS class_id,
      classes.name AS class_name,
      COUNT(students.id) AS student_count,
      COUNT(students.id) AS total_students,
      ROUND(AVG(students.score), 2) AS average_score
    FROM classes
    LEFT JOIN students
      ON classes.id = students.class_id
    GROUP BY classes.id, classes.name
    ORDER BY classes.name ASC
  `);
}
