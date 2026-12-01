# BÀI 3: SỬ DỤNG CÁC API

## BÀI TẬP 03: ỨNG DỤNG NHẬN DIỆN KÍCH THƯỚC MÀN HÌNH

### 1. Link ứng dụng:https://snack.expo.dev/@anhquan2006/screenapp


### 2. Giới thiệu ứng dụng

ScreenApp là ứng dụng nhận diện kích thước màn hình được xây dựng bằng React Native. Ứng dụng có khả năng xác định chiều rộng, chiều cao vùng hiển thị và nhận biết thiết bị đang ở chế độ ngang hay dọc.

Ngoài ra, ứng dụng hiển thị danh sách 6 sản phẩm và tự động thay đổi bố cục phù hợp với kích thước màn hình.

### 3. Các chức năng chính

- Hiển thị chiều rộng và chiều cao vùng hiển thị.
- Xác định chế độ màn hình ngang hoặc dọc.
- Hiển thị danh sách gồm 6 sản phẩm: áo sơ mi, đồng hồ đeo tay, điện thoại, máy tính, ba lô và mũ.
- Màn hình hẹp hiển thị 1 cột.
- Màn hình rộng hiển thị 2 hoặc 3 cột.
- Tự động cập nhật giao diện khi kích thước cửa sổ thay đổi.
- Tách giao diện thẻ sản phẩm thành Component `ProductCard` riêng.

### 4. Công nghệ và Component sử dụng

- **useWindowDimensions:** Lấy và cập nhật kích thước vùng hiển thị.
- **FlatList:** Hiển thị danh sách sản phẩm.
- **ProductCard:** Component hiển thị thông tin từng sản phẩm.
- **Image:** Hiển thị hình ảnh sản phẩm.
- **StyleSheet:** Thiết kế giao diện ứng dụng.

### 5. Hình ảnh minh họa

**Hình 1: Giao diện ứng dụng ở chế độ dọc**

<img width="424" height="789" alt="image" src="https://github.com/user-attachments/assets/d92c4b6f-e6b5-4aa9-907a-e7a373cc7e1a" />


**Hình 2: Giao diện danh sách sản phẩm**

<img width="890" height="477" alt="image" src="https://github.com/user-attachments/assets/792e73b8-b3a7-49fa-86a7-4bda3178f4c1" />


**Hình 3: Giao diện ở chế độ hai cột**

<img width="645" height="658" alt="image" src="https://github.com/user-attachments/assets/ccca5ee8-c7a3-412b-9ef4-ca979e9b88c1" />

**Hình 4: Giao diện ở chế độ ba cột và ở chế độ ngang**

<img width="1136" height="670" alt="image" src="https://github.com/user-attachments/assets/bbb0b4c9-3aee-454a-8903-e940100c0fa3" />


### 6. Kết luận

Qua bài thực hành, em đã biết cách sử dụng API `useWindowDimensions` để nhận diện kích thước màn hình, xác định chế độ ngang hoặc dọc và xây dựng giao diện linh hoạt theo kích thước vùng hiển thị.

Đồng thời, em đã biết cách sử dụng `FlatList` và tách Component để quản lý, hiển thị danh sách sản phẩm trong React Native.


