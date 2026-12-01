# BÀI 3: SỬ DỤNG CÁC API

## BÀI TẬP 02: ỨNG DỤNG SAO CHÉP VĂN BẢN

### 1. Link ứng dung:https://snack.expo.dev/@anhquan2006/-clipboardapp

### 2. Giới thiệu ứng dụng

ClipboardApp là ứng dụng hỗ trợ người dùng nhập và thao tác với văn bản thông qua Clipboard API. Ứng dụng được xây dựng bằng React Native và thư viện `expo-clipboard`.

Giao diện được thiết kế đơn giản, dễ sử dụng, gồm ô nhập văn bản, các nút chức năng và khu vực hiển thị kết quả.

### 3. Các chức năng chính

- **Nhập văn bản:** Cho phép người dùng nhập nội dung vào ô văn bản.
- **Sao chép:** Sao chép nội dung đã nhập vào Clipboard.
- **Dán:** Lấy nội dung từ Clipboard và hiển thị lên màn hình.
- **Xóa:** Xóa nội dung đang nhập và nội dung đã dán.
- **Đếm ký tự:** Tự động hiển thị số lượng ký tự trong ô nhập.
- **Ẩn bàn phím:** Tự động đóng bàn phím sau khi thực hiện sao chép.
- **Kiểm tra dữ liệu:** Hiển thị thông báo khi người dùng chưa nhập nội dung.

### 4. Hình ảnh minh họa

**Hình 1: Giao diện chính của ứng dụng**

<img width="386" height="787" alt="image" src="https://github.com/user-attachments/assets/b6782893-ef6d-43ee-aa96-db43cde64f45" />

**Hình 2: Chức năng nhập và hiển thị số ký tự của nội dung đang nhập**

<img width="338" height="228" alt="image" src="https://github.com/user-attachments/assets/11fc3acc-eb90-49aa-929f-8655adc538ac" />



**Hình 3: Trước khi bấm nút "Sao chép"**


<img width="348" height="447" alt="image" src="https://github.com/user-attachments/assets/1686517c-27b4-4ac9-8f62-f5c9de59d3ca" />



**Sau khi bấm Nút "Sao chép"**


<img width="347" height="448" alt="image" src="https://github.com/user-attachments/assets/05b4df4a-4244-45cf-9865-cd868cac6d5a" />


**Hình 4: Kết quả sau khi dán văn bản**

<img width="361" height="775" alt="image" src="https://github.com/user-attachments/assets/bea5a822-99f9-4937-8d55-892ff50b888a" />


**Sau khi nhân snuts xóa thì mọi thứ dẽ trở lại như ban đầu.**

### 5. Công nghệ sử dụng

- React Native.
- React Hooks (`useState`).
- `TextInput` để nhập văn bản.
- `TouchableOpacity` để tạo các nút chức năng.
- `Keyboard.dismiss()` để ẩn bàn phím.
- `expo-clipboard` để thực hiện sao chép và dán.

### 6. Kết luận

Qua bài thực hành, em đã hiểu cách sử dụng Clipboard API trong React Native để thực hiện chức năng sao chép và dán văn bản. Đồng thời, em biết cách sử dụng React Hooks để quản lý trạng thái, xử lý sự kiện và hiển thị dữ liệu trên giao diện ứng dụng.

