# OFFLINENOTEAPP – ỨNG DỤNG QUẢN LÝ GHI CHÚ OFFLINE

## 1. Lin ứng dụng:https://snack.expo.dev/@anhquan2006/offlinenoteapp



## 2. Giới thiệu ứng dụng

OfflineNoteApp là ứng dụng quản lý ghi chú cá nhân được xây dựng bằng React Native. Ứng dụng cho phép người dùng tạo, chỉnh sửa, xóa, tìm kiếm và phân loại ghi chú một cách đơn giản.

Ứng dụng sử dụng AsyncStorage để lưu trữ dữ liệu trực tiếp trên thiết bị, giúp ghi chú vẫn được giữ lại khi đóng và mở lại ứng dụng. Ngoài ra, ứng dụng còn hỗ trợ tự động lưu bản nháp khi chuyển sang chế độ Background và khôi phục nội dung khi người dùng quay lại.

Giao diện được thiết kế đơn giản, dễ sử dụng, tập trung vào các chức năng chính của ứng dụng.

## 3. Các chức năng chính

- **Thêm ghi chú:** Cho phép nhập tiêu đề, nội dung và lựa chọn danh mục.
- **Chỉnh sửa ghi chú:** Cập nhật nội dung ghi chú đã tạo.
- **Xóa ghi chú:** Hiển thị hộp thoại xác nhận trước khi xóa.
- **Tìm kiếm:** Tìm ghi chú theo tiêu đề hoặc nội dung.
- **Phân loại:** Lọc ghi chú theo Cá nhân, Học tập, Công việc và Quan trọng.
- **Đánh dấu quan trọng:** Đánh dấu hoặc bỏ đánh dấu ghi chú quan trọng.
- **Thao tác vuốt:** Vuốt sang trái để xóa ghi chú, vuốt sang phải để đánh dấu quan trọng.
- **Sao chép và dán:** Hỗ trợ sao chép, dán nội dung thông qua Clipboard.
- **Tự động lưu bản nháp:** Lưu nội dung đang nhập khi ứng dụng chuyển sang Background.
- **Khôi phục bản nháp:** Khôi phục nội dung đã lưu khi mở lại màn hình thêm ghi chú.
- **Lưu trữ offline:** Sử dụng AsyncStorage để lưu dữ liệu trên thiết bị.

## 4. Công nghệ và API sử dụng

| Công nghệ/API | Chức năng |
|---|---|
| React Native | Xây dựng giao diện ứng dụng |
| AsyncStorage | Lưu và đọc dữ liệu ghi chú |
| AppState | Theo dõi trạng thái ứng dụng |
| Clipboard | Sao chép và dán nội dung |
| Keyboard | Đóng bàn phím sau khi lưu |
| PanResponder | Xử lý thao tác vuốt |
| Alert | Hiển thị thông báo và xác nhận xóa |

## 5. Cấu trúc thư mục

```text
OfflineNoteApp
├── App.js
├── components
│   ├── NoteCard.js
│   ├── NoteEditor.js
│   ├── SearchBar.js
│   └── CategoryFilter.js
├── screens
│   ├── HomeScreen.js
│   └── AddEditScreen.js
└── utils
    └── storage.js
```

## 6. Mô tả giao diện và hình ảnh minh họa

### 6.1. Màn hình danh sách ghi chú

Hiển thị danh sách ghi chú đã tạo, ô tìm kiếm, bộ lọc danh mục và nút thêm ghi chú.

<img width="320" height="662" alt="image" src="https://github.com/user-attachments/assets/5a890297-a14d-48e9-86e3-994ee9fa2dbe" />


### 6.2. Màn hình thêm ghi chú

Cho phép người dùng nhập tiêu đề, nội dung, chọn danh mục, sao chép, dán và lưu ghi chú.

<img width="320" height="483" alt="image" src="https://github.com/user-attachments/assets/5457d41b-6349-4aeb-b7d5-48656a0acedb" />


### 6.3. Màn hình chỉnh sửa ghi chú

Cho phép cập nhật tiêu đề, nội dung và danh mục của ghi chú đã có.

<img width="321" height="484" alt="image" src="https://github.com/user-attachments/assets/22a449f4-5faf-432f-a6a2-405932330345" />


### 6.4. Chức năng tìm kiếm và phân loại

Người dùng có thể tìm kiếm ghi chú theo từ khóa và lọc theo từng danh mục.

<img width="321" height="670" alt="image" src="https://github.com/user-attachments/assets/6214ebd0-41c5-4ab5-bb51-6335ba4bd7f3" />


### 6.5. Chức năng xác nhận xóa

Khi người dùng chọn xóa, ứng dụng hiển thị hộp thoại xác nhận trước khi thực hiện.

<img width="315" height="465" alt="image" src="https://github.com/user-attachments/assets/2e1c9868-0d5f-4d57-a057-3af1ef0851ee" />





## 7. Hướng dẫn chạy ứng dụng

1. Truy cập dự án trên Expo Snack.
2. Chờ các thư viện được cài đặt đầy đủ.
3. Chạy ứng dụng bằng thiết bị thật hoặc trình giả lập.
4. Thử các chức năng thêm, sửa, xóa, tìm kiếm và phân loại ghi chú.
5. Kiểm tra thao tác vuốt, sao chép, dán và lưu bản nháp.
6. Đóng và mở lại ứng dụng để kiểm tra dữ liệu đã lưu.

## 8. Kết quả đạt được

Sau khi hoàn thành, ứng dụng OfflineNoteApp đáp ứng các chức năng quản lý ghi chú cơ bản và các yêu cầu về lưu trữ dữ liệu offline, theo dõi trạng thái ứng dụng, thao tác vuốt và sử dụng Clipboard.

Thông qua bài thực hành, em đã vận dụng được các API của React Native để xây dựng một ứng dụng có tính tương tác và lưu trữ dữ liệu trên thiết bị.

**Sinh viên thực hiện: Nguyễn Anh Quân**  
**Lớp: CĐ-CNTT18A**

