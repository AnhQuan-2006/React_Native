# BÀI 3: SỬ DỤNG CÁC API (APPLICATION PROGRAMMING INTERFACE)

## BÀI TẬP 05: ỨNG DỤNG GIÁM SÁT TRẠNG THÁI THIẾT BỊ

### 1. Link ứng dụng:https://snack.expo.dev/@anhquan2006/devicestateapp


### 2. Giới thiệu ứng dụng

DeviceStateApp là ứng dụng giám sát trạng thái hoạt động của thiết bị được xây dựng bằng React Native.

Ứng dụng giúp người dùng theo dõi trạng thái hoạt động hiện tại, trạng thái kết nối mạng, loại kết nối và lịch sử các sự kiện khi ứng dụng thay đổi trạng thái.

### 3. Các chức năng chính

- Hiển thị trạng thái hoạt động hiện tại của ứng dụng.
- Hiển thị trạng thái kết nối mạng và loại kết nối.
- Sử dụng màu xanh khi có kết nối mạng, màu đỏ khi mất kết nối.
- Ghi nhận thời điểm ứng dụng chuyển sang Background và quay lại Foreground.
- Hiển thị lịch sử năm sự kiện gần nhất.
- Tự động cập nhật thông tin khi trạng thái ứng dụng hoặc mạng thay đổi.
- Hủy các Listener khi Component bị unmount.

### 4. Công nghệ sử dụng

- React Native.
- Expo Snack.
- AppState API.
- NetInfo.
- useState và useEffect.
- StyleSheet và ScrollView.

### 5. Cấu trúc chương trình

```text
DeviceStateApp/
│
└── App.js
```

Toàn bộ giao diện và chức năng của ứng dụng được xây dựng trong file App.js.

### 6. Hình ảnh giao diện ứng dụng

**6.1. Giao diện chính**

<img width="423" height="790" alt="image" src="https://github.com/user-attachments/assets/c15bd701-b1e9-4e57-a564-cc188775ad1d" />


**6.2. Trạng thái có kết nối mạng**

<img width="379" height="197" alt="image" src="https://github.com/user-attachments/assets/d911f4df-eb42-4649-9c5e-9fdaa6ca1606" />


**6.3. Trạng thái mất kết nối mạng**

<img width="380" height="185" alt="image" src="https://github.com/user-attachments/assets/2ace7d7a-a01f-4935-b86c-26236d9c5f8f" />


**6.4. Ứng dụng chuyển sang Background**

<img width="353" height="132" alt="image" src="https://github.com/user-attachments/assets/471d531e-c28a-49db-8072-851bd71f7788" />


**6.5. Ứng dụng quay lại Foreground**

<img width="340" height="125" alt="image" src="https://github.com/user-attachments/assets/0aaaa212-1531-4dc3-935a-6cc2908cac0b" />


**6.6. Lịch sử năm sự kiện gần nhất**

<img width="387" height="599" alt="image" src="https://github.com/user-attachments/assets/1e50611b-9e94-452b-a7ce-0a839d8e77ee" />


### 7. Kết luận

Thông qua bài thực hành, em đã hiểu cách sử dụng các API trong React Native để theo dõi trạng thái hoạt động của ứng dụng và kết nối mạng.

Ứng dụng DeviceStateApp giúp em củng cố kiến thức về AppState API, NetInfo, quản lý trạng thái và xử lý các Listener trong React Native.
