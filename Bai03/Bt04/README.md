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

Toàn bộ giao diện và chức năng của ứng dụng được xây dựng trong file `App.js`.

### 5. Một số hình ảnh giao diện ứng dụng

**5.1. Giao diện nhập thông tin hồ sơ**

<img width="372" height="722" alt="image" src="https://github.com/user-attachments/assets/3fbf8540-2084-4ad4-a47c-8ec08d7ac1ab" />


**5.2. Kiểm tra thông tin trước khi lưu**

<img width="361" height="523" alt="image" src="https://github.com/user-attachments/assets/2903c465-ed19-4bfe-90bc-af61bccb90da" />


**5.3. Hiển thị hồ sơ sau khi lưu**

<img width="377" height="497" alt="image" src="https://github.com/user-attachments/assets/e5f82bf9-1cb8-416f-8f08-3f2e90ace9bb" />


**5.4. Cập nhật thông tin hồ sơ**

<img width="372" height="504" alt="image" src="https://github.com/user-attachments/assets/168e0b53-2a98-4715-b59b-c11c5598eeb1" />


**5.5. Hộp thoại xác nhận xóa hồ sơ**

<img width="377" height="311" alt="image" src="https://github.com/user-attachments/assets/b1558b99-3d8e-475d-9da6-4d6313e92edf" />


**5.6. Giao diện sau khi xóa hồ sơ**.Sau khi xóa thì giao diện trở lại ban đầu

<img width="381" height="754" alt="image" src="https://github.com/user-attachments/assets/6e14f424-7551-443b-8a69-08b23ff653f8" />


### 6. Kết luận

Thông qua bài thực hành, em đã hiểu cách sử dụng các API trong React Native, đặc biệt là thư viện AsyncStorage để lưu trữ và quản lý dữ liệu trên thiết bị.

Ứng dụng ProfileApp đã thực hiện các chức năng nhập thông tin, kiểm tra dữ liệu, lưu trữ, đọc lại, cập nhật và xóa hồ sơ cá nhân. Qua đó, em củng cố kiến thức về quản lý trạng thái, xử lý dữ liệu và xây dựng giao diện ứng dụng React Native.
