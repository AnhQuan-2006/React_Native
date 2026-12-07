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

![Màn hình danh sách ghi chú](./images/home.png)

### 6.2. Màn hình thêm ghi chú

Cho phép người dùng nhập tiêu đề, nội dung, chọn danh mục, sao chép, dán và lưu ghi chú.

![Màn hình thêm ghi chú](./images/add-note.png)

### 6.3. Màn hình chỉnh sửa ghi chú

Cho phép cập nhật tiêu đề, nội dung và danh mục của ghi chú đã có.

![Màn hình chỉnh sửa](./images/edit-note.png)

### 6.4. Chức năng tìm kiếm và phân loại

Người dùng có thể tìm kiếm ghi chú theo từ khóa và lọc theo từng danh mục.

![Tìm kiếm và phân loại](./images/search-category.png)

### 6.5. Chức năng xác nhận xóa

Khi người dùng chọn xóa, ứng dụng hiển thị hộp thoại xác nhận trước khi thực hiện.

![Xác nhận xóa](./images/delete-confirm.png)

### 6.6. Chức năng thao tác vuốt

- Vuốt sang trái để xóa ghi chú.
- Vuốt sang phải để đánh dấu ghi chú quan trọng.

![Thao tác vuốt](./images/swipe.png)

### 6.7. Chức năng lưu và khôi phục bản nháp

Ứng dụng tự động lưu bản nháp khi chuyển sang Background và khôi phục nội dung khi người dùng quay lại màn hình thêm ghi chú.

![Lưu và khôi phục bản nháp](./images/draft.png)

### 6.8. Chức năng sao chép và dán

Cho phép sao chép nội dung ghi chú và dán nội dung từ Clipboard vào trình soạn thảo.

![Sao chép và dán](./images/clipboard.png)

## 7. Hướng dẫn chạy ứng dụng

1. Truy cập dự án trên Expo Snack.
2. Chờ các thư viện được cài đặt đầy đủ.
3. Chạy ứng dụng bằng thiết bị thật hoặc trình giả lập.
4. Thử các chức năng thêm, sửa, xóa, tìm kiếm và phân loại ghi chú.
5. Kiểm tra thao tác vuốt, sao chép, dán và lưu bản nháp.
6. Đóng và mở lại ứng dụng để kiểm tra dữ liệu đã lưu.

## 8. Liên kết dự án

- **Expo Snack:** [Dán đường dẫn ứng dụng tại đây]
- **GitHub:** [Dán đường dẫn GitHub bài Bt06 tại đây]

## 9. Kết quả đạt được

Sau khi hoàn thành, ứng dụng OfflineNoteApp đáp ứng các chức năng quản lý ghi chú cơ bản và các yêu cầu về lưu trữ dữ liệu offline, theo dõi trạng thái ứng dụng, thao tác vuốt và sử dụng Clipboard.

Thông qua bài thực hành, em đã vận dụng được các API của React Native để xây dựng một ứng dụng có tính tương tác và lưu trữ dữ liệu trên thiết bị.

**Sinh viên thực hiện: Nguyễn Anh Quân**  
**Lớp: CĐ-CNTT18A**

