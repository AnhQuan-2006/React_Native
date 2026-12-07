BÀI 7. XÂY DỰNG ỨNG DỤNG NHẬT KÝ HÀNH TRÌNH GPS


## 1. Giới thiệu ứng dụng

GPSApp là ứng dụng nhật ký hành trình GPS được xây dựng bằng React Native trên nền tảng Expo Snack.

Ứng dụng sử dụng GPS của thiết bị để xác định vị trí hiện tại, theo dõi sự thay đổi tọa độ, tính tổng quãng đường di chuyển và lưu lại lịch sử hành trình trên thiết bị.

## 2. Link ứng dụng

- **Link ứng dụng:https://snack.expo.dev/@anhquan2006/gpsapp


## 3. Các API sử dụng

| API | Chức năng |
|---|---|
| expo-location | Truy cập GPS và theo dõi vị trí |
| AsyncStorage | Lưu lịch sử hành trình |
| AppState | Theo dõi trạng thái ứng dụng |
| expo-clipboard | Sao chép thông tin hành trình |
| Alert | Hiển thị thông báo và xác nhận thao tác |

## 4. Các chức năng chính

### 4.1. Hiển thị vị trí hiện tại

- Hiển thị vĩ độ (Latitude).
- Hiển thị kinh độ (Longitude).
- Hiển thị độ chính xác GPS.
- Hiển thị thời gian ghi nhận vị trí.
- Kiểm tra quyền truy cập vị trí.

### 4.2. Bắt đầu và kết thúc hành trình

- Người dùng nhấn nút BẮT ĐẦU để ghi nhận hành trình.
- Ứng dụng liên tục cập nhật tọa độ GPS.
- Người dùng nhấn nút KẾT THÚC để hoàn thành hành trình.
- Sử dụng Alert để xác nhận kết thúc.

### 4.3. Tính tổng quãng đường

Sử dụng công thức Haversine để tính khoảng cách giữa hai tọa độ GPS liên tiếp.

Tổng quãng đường được cộng dồn qua các lần cập nhật vị trí.

### 4.4. Lưu lịch sử hành trình

Sử dụng AsyncStorage để lưu:
- Thời gian bắt đầu.
- Thời gian kết thúc.
- Tổng quãng đường.
- Số điểm GPS.
- Thời gian di chuyển.
- Tọa độ đầu và cuối hành trình.

### 4.5. Sao chép thông tin hành trình

Sử dụng expo-clipboard để sao chép thông tin hành trình vào bộ nhớ tạm của thiết bị.

### 4.6. Theo dõi trạng thái ứng dụng

Sử dụng AppState để nhận biết ứng dụng đang ở Foreground, Background hoặc Inactive.

Khi ứng dụng quay lại Foreground, việc theo dõi GPS được tiếp tục nếu hành trình vẫn đang hoạt động.

## 5. Cấu trúc thư mục

```text
Bt07/
├── Readme.md
└── images/
    ├── gps-home.png
    ├── gps-tracking.png
    ├── gps-history.png
    └── gps-copy.png
```

## 6. Hình ảnh minh họa

### 6.1. Giao diện chính và thông tin GPS

<img width="294" height="673" alt="image" src="https://github.com/user-attachments/assets/cbcb836f-6c85-4300-83fd-a1cce26d4683" />

### 6.2. Giao diện khi bắt đầu hành trình

<img width="296" height="533" alt="image" src="https://github.com/user-attachments/assets/777ea8a4-8b56-47c2-85db-2d3c61ab81cc" />


### 6.3. Lịch sử hành trình đã lưu

<img width="304" height="223" alt="image" src="https://github.com/user-attachments/assets/39257d3c-d15e-45b6-b595-cd296deaccca" />


### 6.4. Sao chép thông tin hành trình

<img width="280" height="327" alt="image" src="https://github.com/user-attachments/assets/e2b625dd-4a20-4308-9a68-672ca736a3ff" />


## 7. Các thành phần và dòng code quan trọng

| Thành phần | Nội dung thực hiện |
|---|---|
| App.js | Xử lý GPS, quyền truy cập, theo dõi hành trình và lưu dữ liệu |
| InfoCard.js | Hiển thị thông tin tọa độ, độ chính xác và thời gian |
| HistoryItem.js | Hiển thị thông tin từng hành trình đã lưu |

Các API và phương thức quan trọng:

```javascript
Location.requestForegroundPermissionsAsync()
Location.getCurrentPositionAsync()
Location.watchPositionAsync()
AsyncStorage.setItem()
AsyncStorage.getItem()
AppState.addEventListener()
Clipboard.setStringAsync()
Alert.alert()
```

## 8. Kết quả thực hiện

Ứng dụng GPSApp đã xây dựng các chức năng theo yêu cầu bài thực hành:

- Xin quyền truy cập vị trí thiết bị.
- Hiển thị thông tin GPS hiện tại.
- Theo dõi vị trí khi ứng dụng hoạt động.
- Tính tổng quãng đường di chuyển.
- Bắt đầu và kết thúc hành trình.
- Lưu lịch sử trên thiết bị.
- Sao chép thông tin hành trình.
- Xử lý trường hợp từ chối quyền truy cập GPS.

## 9. Kết luận

Thông qua bài thực hành, em đã tìm hiểu và sử dụng các API trong React Native để xây dựng ứng dụng nhật ký hành trình GPS.

Bài thực hành giúp em hiểu cách truy cập vị trí thiết bị, theo dõi sự thay đổi tọa độ, tính toán quãng đường và lưu trữ dữ liệu cục bộ trên thiết bị.
