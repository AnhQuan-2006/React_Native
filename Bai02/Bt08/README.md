# 🌍 BÀI TẬP 8 – ỨNG DỤNG KHÁM PHÁ ĐỊA ĐIỂM DU LỊCH

## 1. Link ứng dụng:https://snack.expo.dev/@anhquan2006/travellingapp

## 2. Công nghệ sử dụng

- React Native
- Expo Snack
- JavaScript
- React Navigation
- Stack Navigation
- Tab Navigation
- Drawer Navigation
- FlatList
- Flexbox

## 3. Các chức năng chính

### 3.1. Trang chủ

- Thiết kế banner du lịch nổi bật.
- Hiển thị danh sách ít nhất 6 địa điểm du lịch.
- Hiển thị hình ảnh, tên địa điểm, vị trí và đánh giá.
- Phân loại địa điểm theo danh mục Biển, Núi và Văn hóa.
- Nhấn vào địa điểm để xem thông tin chi tiết.

### 3.2. Danh sách yêu thích

- Thêm địa điểm vào danh sách yêu thích.
- Bỏ địa điểm khỏi danh sách yêu thích.
- Hiển thị các địa điểm đã lưu.
- Nhấn vào địa điểm để xem chi tiết.

### 3.3. Thông tin cá nhân

- Hiển thị họ và tên sinh viên.
- Hiển thị lớp học.
- Hiển thị thông tin ứng dụng.

### 3.4. Điều hướng ứng dụng

**Tab Navigation:**

- Trang chủ.
- Yêu thích.
- Cá nhân.

**Drawer Navigation:**

- Giới thiệu.
- Cài đặt.
- Liên hệ.

**Stack Navigation:**

- Điều hướng từ danh sách địa điểm đến màn hình chi tiết.
- Quay lại màn hình trước đó.

## 4. Các Component bắt buộc

| Component       | Chức năng                     |
| --------------- | ----------------------------- |
| TravelHeader    | Thanh tiêu đề và nút mở menu  |
| DestinationCard | Hiển thị thẻ địa điểm du lịch |
| CategoryList    | Hiển thị danh mục địa điểm    |
| FavoriteCard    | Hiển thị địa điểm yêu thích   |
| ProfileInfo     | Hiển thị thông tin cá nhân    |

## 5. Cấu trúc thư mục

```text
TravellingApp/
│
├── App.js
│
├── components/
│   ├── AboutScreen.js
│   ├── CategoryList.js
│   ├── ContactScreen.js
│   ├── DestinationCard.js
│   ├── DestinationsCard.js
│   ├── DetailScreen.js
│   ├── FavoriteCard.js
│   ├── FavoriteScreen.js
│   ├── HomeScreen.js
│   ├── ProfileInfo.js
│   ├── ProfileScreen.js
│   ├── SettingsScreen.js
│   └── TravelHeader.js
│
├── package.json
│
└── README.md
```

## 6. Hình ảnh minh họa giao diện

### 6.1. Giao diện trang chủ

Hiển thị banner du lịch, danh mục và danh sách các địa điểm nổi bật.

<img width="431" height="422" alt="image" src="https://github.com/user-attachments/assets/6244bf5c-96aa-47b8-b7f5-d59abec32711" />


### 6.2. Giao diện danh sách địa điểm du lịch

Hiển thị hình ảnh, tên, vị trí và giá tham khảo của các địa điểm.

<img width="437" height="752" alt="image" src="https://github.com/user-attachments/assets/acb1728c-1bd7-4c18-a933-fc6455ace3dc" />


### 6.3. Giao diện danh mục địa điểm

Lọc các địa điểm theo Biển, Núi và Văn hóa.

<img width="422" height="765" alt="image" src="https://github.com/user-attachments/assets/0178dcdf-b6c5-47d2-9bb9-c0a3a7e2de49" />


### 6.4. Giao diện chi tiết địa điểm

Hiển thị hình ảnh, thông tin giới thiệu, đánh giá và giá tham khảo.

<img width="431" height="665" alt="image" src="https://github.com/user-attachments/assets/bb5cbcfb-8b96-491e-a2df-da306757983d" />


### 6.5. Giao diện danh sách yêu thích

Hiển thị các địa điểm đã được người dùng lựa chọn.

<img width="430" height="747" alt="image" src="https://github.com/user-attachments/assets/6caef07b-84ea-479b-8b18-910fbb20d2cc" />


### 6.6. Giao diện thông tin cá nhân

Hiển thị thông tin sinh viên và ứng dụng.

<img width="431" height="463" alt="image" src="https://github.com/user-attachments/assets/ad4ed6b2-aa02-4996-a49e-5fe43a47f911" />


### 6.7. Giao diện Drawer Navigation

Hiển thị các mục Giới thiệu, Cài đặt và Liên hệ.

<img width="427" height="777" alt="image" src="https://github.com/user-attachments/assets/eeafbef6-3f8d-4642-a391-a81dc06402da" />


### 6.8. Giao diện cài đặt

Cho phép bật hoặc tắt thông báo du lịch.

<img width="422" height="673" alt="image" src="https://github.com/user-attachments/assets/7e6602f6-a8e6-4ff8-91f3-0c1e8f285936" />



## 8. Kết quả thực hiện

Sau khi hoàn thành bài thực hành, ứng dụng đạt được các yêu cầu:

- Xây dựng giao diện trang chủ có banner du lịch.
- Hiển thị 6 địa điểm du lịch trở lên.
- Xây dựng màn hình danh sách yêu thích.
- Xây dựng màn hình thông tin cá nhân.
- Sử dụng Tab Navigation để chuyển đổi giữa 3 màn hình chính.
- Sử dụng Drawer Navigation cho các màn hình phụ.
- Sử dụng Stack Navigation để mở màn hình chi tiết địa điểm.
- Sử dụng FlatList để hiển thị danh sách.
- Sử dụng Flexbox để bố trí giao diện.


Đồng thời, em đã thực hành sử dụng Stack Navigation, Tab Navigation, Drawer Navigation, FlatList và Flexbox để tổ chức giao diện và điều hướng giữa các màn hình một cách nhất quán.
