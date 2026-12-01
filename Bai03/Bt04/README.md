# BÀI 3: SỬ DỤNG CÁC API (APPLICATION PROGRAMMING INTERFACE)

## BÀI TẬP 04: ỨNG DỤNG HỒ SƠ CÁ NHÂN

### 1. Link ứng dụng:https://snack.expo.dev/@anhquan2006/profileapp


### 2. Giới thiệu ứng dụng

ProfileApp là ứng dụng quản lý hồ sơ cá nhân sinh viên được xây dựng bằng React Native. Ứng dụng cho phép người dùng nhập, lưu trữ, xem, cập nhật và xóa thông tin cá nhân.

Ứng dụng sử dụng thư viện AsyncStorage để lưu dữ liệu ngay trên thiết bị, giúp thông tin vẫn được giữ lại khi đóng và mở lại ứng dụng.

### 3. Các chức năng chính

- Nhập mã sinh viên.
- Nhập họ và tên.
- Nhập lớp.
- Nhập địa chỉ email.
- Nhập sở thích cá nhân.
- Kiểm tra dữ liệu bắt buộc trước khi lưu.
- Kiểm tra định dạng email hợp lệ.
- Lưu thông tin bằng AsyncStorage.
- Tự động đọc và hiển thị hồ sơ đã lưu khi mở lại ứng dụng.
- Cho phép cập nhật thông tin hồ sơ.
- Cho phép xóa hồ sơ.
- Hiển thị hộp thoại xác nhận trước khi xóa dữ liệu.

### 4. Công nghệ và thành phần sử dụng

- **React Native:** Xây dựng giao diện ứng dụng.
- **Expo Snack:** Môi trường lập trình và chạy ứng dụng.
- **AsyncStorage:** Lưu trữ dữ liệu hồ sơ trên thiết bị.
- **useState:** Quản lý trạng thái và dữ liệu biểu mẫu.
- **useEffect:** Tự động tải dữ liệu khi ứng dụng khởi chạy.
- **TextInput:** Nhập thông tin sinh viên.
- **TouchableOpacity:** Tạo các nút chức năng.
- **Modal:** Hiển thị hộp thoại xác nhận xóa.
- **ScrollView:** Hỗ trợ cuộn nội dung.

### 5. Cấu trúc chương trình

```text
ProfileApp/
│
└── App.js
```

Toàn bộ giao diện và chức năng của ứng dụng được xây dựng trong file `App.js`.

### 6. Một số hình ảnh giao diện ứng dụng

**6.1. Giao diện nhập thông tin hồ sơ**

<img width="372" height="722" alt="image" src="https://github.com/user-attachments/assets/3fbf8540-2084-4ad4-a47c-8ec08d7ac1ab" />


**6.2. Kiểm tra dữ liệu trước khi lưu**

![Kiểm tra dữ liệu](./images/kiem-tra-du-lieu.png)

**6.3. Hiển thị hồ sơ sau khi lưu**

![Hồ sơ đã lưu](./images/ho-so-da-luu.png)

**6.4. Cập nhật thông tin hồ sơ**

![Cập nhật hồ sơ](./images/cap-nhat-ho-so.png)

**6.5. Hộp thoại xác nhận xóa hồ sơ**

![Xác nhận xóa](./images/xac-nhan-xoa.png)

**6.6. Giao diện sau khi xóa hồ sơ**

![Sau khi xóa hồ sơ](./images/sau-khi-xoa.png)

### 7. Đường dẫn ứng dụng Expo Snack

- **Expo Snack:** [Dán đường dẫn dự án ProfileApp tại đây]

### 8. Kết luận

Thông qua bài thực hành, em đã hiểu cách sử dụng các API trong React Native, đặc biệt là thư viện AsyncStorage để lưu trữ và quản lý dữ liệu trên thiết bị.

Ứng dụng ProfileApp đã thực hiện các chức năng nhập thông tin, kiểm tra dữ liệu, lưu trữ, đọc lại, cập nhật và xóa hồ sơ cá nhân. Qua đó, em củng cố kiến thức về quản lý trạng thái, xử lý dữ liệu và xây dựng giao diện ứng dụng React Native.
