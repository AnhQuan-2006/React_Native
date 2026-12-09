#  STUDENT APP – ỨNG DỤNG QUẢN LÝ SINH VIÊN

## 1. Link ứng dụng:https://snack.expo.dev/@anhquan2006/studentapp


## 2. Công nghệ sử dụng

- React Native
- Expo
- JavaScript
- Expo SQLite
- React Hooks

## 3. Các chức năng chính

### 3.1. Quản lý sinh viên

- Hiển thị danh sách sinh viên.
- Thêm sinh viên mới.
- Chỉnh sửa thông tin sinh viên.
- Xóa sinh viên.
- Kiểm tra dữ liệu nhập trước khi lưu.

### 3.2. Quản lý lớp học

- Hiển thị danh sách lớp học.
- Thêm lớp học mới.
- Chỉnh sửa tên lớp.
- Xóa lớp học.

### 3.3. Tìm kiếm và sắp xếp

- Tìm kiếm sinh viên theo mã hoặc họ tên.
- Lọc sinh viên theo lớp.
- Sắp xếp theo họ tên.
- Sắp xếp theo điểm số.

### 3.4. Thống kê

- Thống kê số lượng sinh viên của từng lớp.
- Tính điểm trung bình của từng lớp.
- Hiển thị tổng số sinh viên.

### 3.5. Lưu trữ dữ liệu

- Sử dụng SQLite để lưu dữ liệu.
- Tổ chức dữ liệu thành hai bảng `classes` và `students`.
- Thiết lập quan hệ giữa lớp học và sinh viên.
- Dữ liệu được duy trì sau khi đóng và mở lại ứng dụng.

## 4. Cấu trúc thư mục

```text
StudentApp/
│
├── App.js
│
├── database/
│   └── database.js
│
├── components/
│   ├── StudentItem.js
│   ├── StudentForm.js
│   ├── ClassManager.js
│   └── Statistics.js
│
├── data/
│   └── initialData.js
│
├── package.json
│
└── README.md
```

## 5. Hình ảnh minh họa

### 5.1. Giao diện chính – Danh sách sinh viên

<img width="440" height="787" alt="image" src="https://github.com/user-attachments/assets/a4c41245-1a7b-4294-a862-627c35e1e3c6" />



### 5.2. Giao diện thêm sinh viên

<img width="357" height="586" alt="image" src="https://github.com/user-attachments/assets/ec16d234-785c-475a-bb5f-6c045e718676" />


### 5.3. Giao diện chỉnh sửa sinh viên

<img width="330" height="592" alt="image" src="https://github.com/user-attachments/assets/3a90dd52-c42f-4fd3-bfdc-310f0939b9cf" />


### 5.4. Chức năng xóa sinh viên

<img width="599" height="253" alt="image" src="https://github.com/user-attachments/assets/82a980bf-2acf-4d29-9a34-de6402e7a3c4" />


### 5.5. Chức năng tìm kiếm sinh viên

<img width="442" height="782" alt="image" src="https://github.com/user-attachments/assets/9f8a1ef9-0c5a-47df-9275-3414d4d37e51" />


### 5.6. Chức năng lọc và sắp xếp

<img width="439" height="804" alt="image" src="https://github.com/user-attachments/assets/0bcf6a73-ec75-4248-a17d-ad59de7af5cb" />


### 5.7. Giao diện quản lý lớp học

<img width="441" height="740" alt="image" src="https://github.com/user-attachments/assets/a31a8da1-9c49-4213-a145-595050c0029d" />


### 5.8. Giao diện thống kê sinh viên

<img width="439" height="773" alt="image" src="https://github.com/user-attachments/assets/86017e31-394e-4790-a902-e4889ad4a13c" />


## 7. Kết quả thực hiện

- Xây dựng được ứng dụng quản lý sinh viên bằng React Native.
- Thực hiện được các chức năng thêm, sửa, xóa và hiển thị sinh viên.
- Quản lý được thông tin lớp học.
- Tìm kiếm, lọc và sắp xếp sinh viên.
- Thống kê số lượng và điểm trung bình sinh viên theo lớp.
- Lưu trữ dữ liệu bằng SQLite.

n.
