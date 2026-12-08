# Bài 01. Ứng dụng cài đặt cá nhân (My Settings)

**Sinh viên:** Nguyễn Anh Quân  
**Lớp:** CĐ-CNTT18A  
**Môn học:** React Native  
**Bài thực hành:** Bài 4 – Sử dụng các API (Application Programming Interface)

## link ứng dụng:https://snack.expo.dev/@anhquan2006/settingsapp

## 1. Giới thiệu

Xây dựng ứng dụng quản lý cài đặt cá nhân bằng React Native và Expo Snack.

Ứng dụng cho phép người dùng thay đổi thông tin cá nhân, tùy chỉnh ngôn ngữ, kích thước chữ, giao diện và trạng thái thông báo. Các cài đặt được lưu trữ bằng AsyncStorage để duy trì dữ liệu khi đóng và mở lại ứng dụng.

## 2. Công nghệ sử dụng

- React Native.
- Expo Snack.
- JavaScript.
- AsyncStorage (`@react-native-async-storage/async-storage`).
- React Hooks: `useState`, `useEffect`.

## 3. Cấu trúc thư mục

```text
Bt01/
│
├── App.js
│
├── components/
│   └── SettingRow.js
│
├── screens/
│   └── SettingsScreen.js
│
└── README.md
```

## 4. Các chức năng đã thực hiện

### 4.1. Quản lý thông tin cá nhân

- Nhập và chỉnh sửa họ tên.
- Nhập và chỉnh sửa địa chỉ Email.
- Hiển thị thông tin cá nhân trên giao diện.

### 4.2. Tùy chỉnh ngôn ngữ

- Tiếng Việt.
- English.
- Nội dung giao diện thay đổi theo ngôn ngữ được chọn.

### 4.3. Tùy chỉnh kích thước chữ

- 14px.
- 16px.
- 20px.
- Hiển thị nội dung xem trước theo kích thước chữ đã chọn.

### 4.4. Chuyển đổi giao diện

- Chế độ sáng.
- Chế độ tối.
- Giao diện tự động thay đổi màu nền, màu chữ và màu các thẻ cài đặt.

### 4.5. Quản lý thông báo

- Sử dụng Switch để bật hoặc tắt thông báo.
- Lưu trạng thái thông báo đã chọn.

### 4.6. Lưu cài đặt bằng AsyncStorage

- Lưu thông tin cá nhân và các tùy chọn.
- Tự động đọc dữ liệu khi mở ứng dụng.
- Giữ lại cài đặt sau khi tải lại hoặc mở lại ứng dụng.

### 4.7. Khôi phục cài đặt mặc định

- Hiển thị hộp thoại xác nhận trước khi khôi phục.
- Cho phép chọn Hủy hoặc Đặt lại.
- Khôi phục toàn bộ thông tin và tùy chọn mặc định.
- Lưu cấu hình mặc định vào AsyncStorage.
- Hiển thị thông báo khi khôi phục thành công hoặc thất bại.

## 5. Kết quả thực hiện

### 5.1. Giao diện cài đặt cá nhân

<img width="467" height="662" alt="image" src="https://github.com/user-attachments/assets/a878c026-b655-4fa9-afe0-a17ef061cf85" />


### 5.2. Chỉnh sửa thông tin cá nhân

<img width="456" height="668" alt="image" src="https://github.com/user-attachments/assets/583b6f31-dae6-4971-99e8-72564790354d" />


### 5.3. Chuyển đổi ngôn ngữ

<img width="444" height="607" alt="image" src="https://github.com/user-attachments/assets/2e4a9ec0-d6a0-43ff-9701-61182050ddc0" />


### 5.4. Chuyển đổi giao diện  tối

<img width="450" height="665" alt="image" src="https://github.com/user-attachments/assets/704904a7-e270-43ee-81cf-4d3aa9d8685a" />


### 5.5. Điều chỉnh kích thước chữ

<img width="435" height="495" alt="image" src="https://github.com/user-attachments/assets/e0ff6b95-b296-48bf-846d-ba67cb01020c" />


### 5.6. Bật và tắt thông báo

<img width="436" height="73" alt="image" src="https://github.com/user-attachments/assets/c4b753af-4408-483d-a953-65dc81b0abd3" />


<img width="426" height="71" alt="image" src="https://github.com/user-attachments/assets/31d61c22-0583-4e7e-9b12-159ad77e5176" />

### 5.7. Hộp thoại xác nhận khôi phục

<img width="441" height="438" alt="image" src="https://github.com/user-attachments/assets/5ab30589-119f-42da-a910-de2bc2738740" />


### 5.8. Kết quả khôi phục cài đặt mặc định

<img width="454" height="640" alt="image" src="https://github.com/user-attachments/assets/b55b76a8-a82a-4e21-b26c-f568dbcdad76" />


## 6. Hướng dẫn chạy ứng dụng

**Bước 1:** Truy cập Expo Snack:

https://snack.expo.dev/@anhquan2006/settingsapp

**Bước 2:** Tạo dự án mới với tên:

`SettingsApp`

**Bước 3:** Tạo các file theo đúng cấu trúc thư mục ở mục 3.

**Bước 4:** Cài đặt thư viện:

```bash
@react-native-async-storage/async-storage
```

**Bước 5:** Dán mã nguồn vào các file tương ứng và chạy ứng dụng.

## 7. Liên kết dự án

- **Tên ứng dụng:** SettingsApp
- **Expo Snack:** Dán đường dẫn dự án Expo Snack của bạn tại đây.
- **GitHub:** Dán đường dẫn repository bài tập tại đây.

## 8. Kết luận

Qua bài thực hành, em đã xây dựng được ứng dụng cài đặt cá nhân bằng React Native.

Ứng dụng đáp ứng các chức năng yêu cầu như quản lý thông tin cá nhân, thay đổi ngôn ngữ, điều chỉnh kích thước chữ, chuyển đổi giao diện sáng tối, bật tắt thông báo và lưu dữ liệu bằng AsyncStorage.

Ngoài ra, ứng dụng còn hỗ trợ khôi phục cài đặt mặc định thông qua hộp thoại xác nhận. Qua đó, em hiểu rõ hơn cách sử dụng React Hooks và AsyncStorage trong quá trình phát triển ứng dụng React Native.

---

**Sinh viên thực hiện:** Nguyễn Anh Quân  
**Lớp:** CĐ-CNTT18A

