# BÀI 3: ỨNG DỤNG XÁC NHẬN THAO TÁC
Link ứng dụng:https://snack.expo.dev/@anhquan2006/allertapp

## 1. Giới thiệu ứng dụng

Ứng dụng xác nhận thao tác được xây dựng bằng React Native nhằm vận dụng các API trong quá trình phát triển ứng dụng di động.

Ứng dụng cung cấp giao diện quản lý thông tin với ba chức năng chính: Lưu thông tin, Xóa dữ liệu và Thoát. Khi người dùng thực hiện thao tác, ứng dụng sẽ hiển thị thông báo hoặc hộp thoại xác nhận phù hợp.

## 2. Các chức năng chính

### 2.1. Chức năng lưu thông tin

- Khi nhấn nút **Lưu thông tin**, ứng dụng hiển thị thông báo lưu thông tin thành công.
- Cập nhật trạng thái dữ liệu thành **Đã lưu**.
- Hiển thị kết quả thao tác trên màn hình.

### 2.2. Chức năng xóa dữ liệu

- Khi nhấn nút **Xóa dữ liệu**, ứng dụng hiển thị hộp thoại xác nhận.
- Hộp thoại có hai lựa chọn:
  - **Đồng ý:** Xác nhận xóa dữ liệu và cập nhật kết quả.
  - **Hủy bỏ:** Không xóa dữ liệu và hiển thị lựa chọn của người dùng.

### 2.3. Chức năng thoát ứng dụng

- Khi nhấn nút **Thoát**, ứng dụng hiển thị hộp thoại xác nhận kết thúc phiên làm việc.
- Hộp thoại có hai lựa chọn:
  - **Đồng ý:** Xác nhận kết thúc phiên làm việc.
  - **Hủy bỏ:** Hủy thao tác thoát và tiếp tục sử dụng ứng dụng.

### 2.4. Hiển thị kết quả thao tác

- Hiển thị trạng thái dữ liệu hiện tại.
- Hiển thị kết quả tương ứng sau mỗi thao tác.
- Thông báo khi phiên làm việc đã kết thúc.

## 3. Công nghệ và API sử dụng

- **React Native:** Xây dựng giao diện ứng dụng.
- **useState:** Quản lý trạng thái dữ liệu và kết quả thao tác.
- **Alert API:** Hiển thị thông báo và hộp thoại xác nhận trên thiết bị.
- **Modal:** Hiển thị hộp thoại xác nhận khi chạy trên Web.
- **TouchableOpacity:** Tạo các nút thao tác.
- **StyleSheet:** Thiết kế và định dạng giao diện ứng dụng.
- **Platform:** Kiểm tra nền tảng chạy ứng dụng (Web hoặc thiết bị di động).

## 4. Hình ảnh minh chứng

### 4.1. Giao diện chính của ứng dụng

Màn hình chính hiển thị tiêu đề ứng dụng, thông tin sinh viên, trạng thái dữ liệu và ba nút chức năng: Lưu thông tin, Xóa dữ liệu và Thoát.

<img width="380" height="744" alt="image" src="https://github.com/user-attachments/assets/e9b82889-a42e-47d9-97ff-c344f2caee47" />


### 4.2. Chức năng lưu thông tin

Khi người dùng nhấn nút **Lưu thông tin**, ứng dụng hiển thị thông báo lưu thông tin thành công và cập nhật trạng thái dữ liệu.

<img width="387" height="278" alt="image" src="https://github.com/user-attachments/assets/25124cf9-7df2-4060-88a3-b2c570cd10d2" />

<img width="370" height="142" alt="image" src="https://github.com/user-attachments/assets/1f0961b0-cb4d-4f9b-9381-e4e3606fa3e8" />

<img width="373" height="191" alt="image" src="https://github.com/user-attachments/assets/4fadec88-059d-40cb-a2e6-8e662e12c935" />




### 4.3. Chức năng xóa dữ liệu

Khi người dùng nhấn nút **Xóa dữ liệu**, ứng dụng hiển thị hộp thoại xác nhận với hai lựa chọn Đồng ý và Hủy bỏ.

<img width="355" height="245" alt="image" src="https://github.com/user-attachments/assets/6839a7be-b9c7-45aa-9476-99a3fce96b56" />

<img width="351" height="121" alt="image" src="https://github.com/user-attachments/assets/ffddee24-1270-46d8-b822-fd00e01a67d7" />

### 4.4. Chức năng thoát ứng dụng

Khi người dùng nhấn nút **Thoát**, ứng dụng hiển thị hộp thoại xác nhận kết thúc phiên làm việc.

<img width="350" height="223" alt="image" src="https://github.com/user-attachments/assets/0374d64e-b364-4a3a-b7ed-4177255dcb07" />

<img width="364" height="133" alt="image" src="https://github.com/user-attachments/assets/86ed5334-84d7-455e-9637-659e17d117d6" />



## 5. Kết quả đạt được

Sau khi hoàn thành bài thực hành, ứng dụng thực hiện được các chức năng:

- Lưu thông tin và hiển thị thông báo thành công.
- Xác nhận trước khi xóa dữ liệu.
- Xác nhận trước khi kết thúc phiên làm việc.
- Hiển thị kết quả thao tác trực tiếp trên giao diện.
- Quản lý trạng thái ứng dụng bằng useState.

## 6 Kết luận

Qua bài thực hành, em đã hiểu và vận dụng được cách sử dụng Alert API, quản lý trạng thái bằng useState và xây dựng giao diện tương tác trong React Native.

Bài thực hành giúp em hiểu rõ hơn cách tạo thông báo, hộp thoại xác nhận và xử lý lựa chọn của người dùng trong ứng dụng di động.
