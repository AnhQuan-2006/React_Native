# SHOPPINGAPP – ỨNG DỤNG ĐẶT MÓN ĂN

Link:https://snack.expo.dev/@anhquan2006/-shoppingapp

## 1. Giới thiệu đề tài

ShoppingApp là ứng dụng đặt món ăn được xây dựng bằng React Native. Ứng dụng cho phép người dùng xem thực đơn, xem chi tiết món ăn, thêm món vào giỏ hàng, điều chỉnh số lượng và xác nhận đặt hàng.

Ứng dụng sử dụng Redux Toolkit để quản lý trạng thái giỏ hàng giữa các màn hình.

## 2. Công nghệ sử dụng

- React Native
- Expo Snack
- JavaScript
- Redux Toolkit
- React Redux
- React Navigation

## 3. Các chức năng chính

### 3.1. Trang chủ
- Hiển thị danh sách các món ăn.
- Hiển thị hình ảnh, tên và giá tiền.
- Xem chi tiết từng món ăn.
- Hiển thị biểu tượng và số lượng giỏ hàng.

### 3.2. Chi tiết món ăn
- Hiển thị hình ảnh và thông tin món ăn.
- Giới thiệu món ăn.
- Hiển thị nguyên liệu.
- Mô tả hương vị đặc trưng.
- Thêm món ăn vào giỏ hàng.

### 3.3. Giỏ hàng
- Hiển thị các món ăn đã chọn.
- Tăng hoặc giảm số lượng.
- Xóa món ăn.
- Tính tổng số lượng và tổng tiền.

### 3.4. Xác nhận đặt hàng
- Hiển thị số loại món ăn.
- Hiển thị tổng tiền.
- Xác nhận đặt hàng.
- Hiển thị thông báo đặt hàng thành công.
- Xóa giỏ hàng sau khi đặt hàng.

## 4. Cấu trúc thư mục

```text
ShoppingApp/
│
├── App.js
├── components/
│   ├── ProductCard.js
│   ├── ProductDetail.js
│   ├── CartItem.js
│   ├── CartBadge.js
│   └── CartSummary.js
│
├── data/
│   └── products.js
│
├── redux/
│   ├── store.js
│   └── cartSlice.js
│
├── screens/
│   ├── HomeScreen.js
│   ├── DetailScreen.js
│   ├── CartScreen.js
│   └── CheckoutScreen.js
│
├── images/
│   ├── trang-chu.png
│   ├── chi-tiet-mon-an.png
│   ├── gio-hang.png
│   └── dat-hang-thanh-cong.png
│
└── README.md
```

## 5. Hình ảnh minh họa giao diện

### 5.1. Giao diện trang chủ

Hiển thị thực đơn nhà hàng với danh sách món ăn, hình ảnh, giá tiền và nút xem chi tiết.

<img width="457" height="690" alt="image" src="https://github.com/user-attachments/assets/c67b2b03-aed9-4095-8c5e-9bdc4ad16aff" />


### 5.2. Giao diện chi tiết món ăn

Hiển thị thông tin giới thiệu, nguyên liệu và hương vị đặc trưng của món ăn.

<img width="481" height="714" alt="image" src="https://github.com/user-attachments/assets/1623ff49-4694-4a33-9231-f65c36c78d5f" />



### 5.3. Giao diện giỏ hàng

Hiển thị danh sách món ăn đã chọn, số lượng và tổng tiền đơn hàng.

<img width="463" height="79" alt="image" src="https://github.com/user-attachments/assets/06a0cc6b-97f9-4da7-b818-ec33bd1deb54" />


<img width="475" height="744" alt="image" src="https://github.com/user-attachments/assets/37e470aa-6756-4fb8-abde-fd67dcf96c75" />



### 5.4. Giao diện đặt hàng thành công

Hiển thị thông báo đặt hàng thành công sau khi người dùng xác nhận đặt hàng.

<img width="470" height="623" alt="image" src="https://github.com/user-attachments/assets/ffea44d9-6cfa-4734-99c3-b78879360931" />

<img width="482" height="621" alt="image" src="https://github.com/user-attachments/assets/0762e8e6-e7ea-4b74-89cb-f6e9709fb37c" />



## 6. Hướng dẫn chạy ứng dụng

1. Mở dự án trên Expo Snack.
2. Kiểm tra cấu trúc thư mục và các tập tin.
3. Cài đặt các thư viện cần thiết.
4. Chạy ứng dụng bằng Expo Snack.
5. Sử dụng Preview hoặc Expo Go để trải nghiệm ứng dụng.

## 7. Kết quả đạt được

Sau khi hoàn thành, ứng dụng thực hiện được các chức năng:

- Hiển thị thực đơn món ăn.
- Xem chi tiết món ăn.
- Thêm món ăn vào giỏ hàng.
- Tăng, giảm và xóa món ăn.
- Tính tổng tiền đơn hàng.
- Xác nhận đặt hàng thành công.

## 8. Kết luận

Thông qua bài thực hành, em đã vận dụng React Native để xây dựng ứng dụng đặt món ăn, sử dụng Redux Toolkit để quản lý trạng thái giỏ hàng và React Navigation để điều hướng giữa các màn hình.


