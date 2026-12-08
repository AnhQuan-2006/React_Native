# BÀI 2. ỨNG DỤNG SỔ TAY CÁ NHÂN (MY NOTEBOOK)

## 1.Link ứng dụng:https://snack.expo.dev/@anhquan2006/notebookapp


## 2. Giới thiệu ứng dụng

NotebookApp là ứng dụng sổ tay cá nhân được xây dựng bằng React Native trên nền tảng Expo Snack. Ứng dụng giúp người dùng quản lý các ghi chú cá nhân một cách dễ dàng, thuận tiện và khoa học.

Người dùng có thể tạo ghi chú mới, chỉnh sửa nội dung, xóa ghi chú không cần thiết, tìm kiếm ghi chú và phân loại ghi chú theo từng danh mục.

Ứng dụng sử dụng thư viện `expo-file-system` để lưu trữ dữ liệu vào tệp `notes.json`, hỗ trợ đọc dữ liệu khi khởi động ứng dụng, sao lưu và khôi phục dữ liệu.


## 3. Các chức năng chính

### 3.1. Quản lý ghi chú

- Thêm ghi chú mới.
- Chỉnh sửa ghi chú đã tạo.
- Xóa ghi chú.
- Tìm kiếm ghi chú theo tiêu đề hoặc nội dung.
- Hiển thị danh sách ghi chú bằng FlatList.

### 3.2. Thông tin ghi chú

Mỗi ghi chú bao gồm:
- Mã ghi chú.
- Tiêu đề.
- Nội dung.
- Danh mục.
- Ngày cập nhật.

### 3.3. Phân loại và thống kê

Ứng dụng hỗ trợ 3 danh mục:
- Học tập.
- Công việc.
- Cá nhân.

Hiển thị tổng số ghi chú và số lượng ghi chú thuộc từng danh mục.

### 3.4. Lưu trữ dữ liệu

- Sử dụng thư viện `expo-file-system`.
- Lưu danh sách ghi chú vào tệp `notes.json`.
- Đọc dữ liệu từ tệp khi khởi động ứng dụng.
- Xử lý trường hợp tệp chưa tồn tại.
- Kiểm tra và xử lý dữ liệu JSON không hợp lệ.

### 3.5. Sao lưu và khôi phục

- Sao lưu dữ liệu ghi chú.
- Khôi phục dữ liệu từ bản sao lưu.
- Kiểm tra khả năng khôi phục dữ liệu sau khi xóa danh sách ghi chú.



## 4. Hình ảnh kết quả thực hiện

### 4.1. Giao diện màn hình chính

<img width="462" height="742" alt="image" src="https://github.com/user-attachments/assets/93f98457-6cc6-4829-9b1b-12f6daf16355" />



### 4.2. Giao diện thêm ghi chú

<img width="458" height="375" alt="image" src="https://github.com/user-attachments/assets/c43ab728-9711-49ae-829d-863302f49808" />



### 4.3. Giao diện danh sách ghi chú

<img width="454" height="742" alt="image" src="https://github.com/user-attachments/assets/e968419c-7d21-42b0-bd3a-98254c535ca2" />



### 4.4. Giao diện sửa và xóa ghi chú

<img width="466" height="376" alt="image" src="https://github.com/user-attachments/assets/ca56cf77-1e85-4171-8a4b-46205e8320cf" />


<img width="784" height="255" alt="image" src="https://github.com/user-attachments/assets/f95e81d2-7b30-4cbf-9964-d3ad57493a08" />



### 4.5. Giao diện trước khi sao lưu và sau khi khôi phục dữ liệu

<img width="443" height="456" alt="image" src="https://github.com/user-attachments/assets/fe4f91ca-e597-40a2-8e68-941b580a49d7" />

<img width="465" height="721" alt="image" src="https://github.com/user-attachments/assets/c6f0060a-f6f3-426d-ba53-91b8991baa65" />

## 5. Kiểm thử ứng dụng

Các trường hợp kiểm thử:

| STT | Nội dung kiểm thử | Kết quả mong đợi |
|---|---|---|
| 1 | Thêm ghi chú mới | Thêm thành công |
| 2 | Chỉnh sửa ghi chú | Cập nhật thành công |
| 3 | Xóa ghi chú | Xóa thành công |
| 4 | Tìm kiếm ghi chú | Hiển thị kết quả phù hợp |
| 5 | Phân loại ghi chú | Thống kê chính xác |
| 6 | Tạo 10 ghi chú | Hiển thị đủ 10 ghi chú |
| 7 | Sao lưu dữ liệu | Sao lưu thành công |
| 8 | Xóa danh sách ghi chú | Danh sách trống |
| 9 | Khôi phục dữ liệu | Khôi phục thành công |
| 10 | Khởi động lại ứng dụng | Đọc lại dữ liệu đã lưu |




