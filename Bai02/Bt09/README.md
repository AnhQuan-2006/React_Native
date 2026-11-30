# BT09 – FLASHCARD APP
Linhk ứng dụng:https://snack.expo.dev/@anhquan2006/flashcardapp

## 1. Giới thiệu bài thực hành

**Tên ứng dụng:** FlashCardApp

**Mục tiêu:** Vận dụng Animated API trong React Native để xây dựng ứng dụng học từ vựng tiếng Anh bằng Flashcard có tính tương tác.

Ứng dụng cho phép người dùng lựa chọn bộ từ vựng, xem từ tiếng Anh, lật thẻ để xem nghĩa tiếng Việt, đánh dấu mức độ ghi nhớ và theo dõi tiến độ học tập.

## 2. Công nghệ sử dụng

- React Native
- Expo Snack
- JavaScript
- Animated API
- React Hooks (`useState`, `useRef`, `useEffect`)

## 3. Các chức năng chính

### 3.1. Màn hình chọn bộ từ vựng
- Hiển thị danh sách các bộ từ vựng.
- Cho phép người dùng lựa chọn bộ từ muốn học.
- Hiển thị thông tin bộ từ vựng.

### 3.2. Hiển thị Flashcard
- Hiển thị từ vựng tiếng Anh ở mặt trước.
- Hiển thị nghĩa tiếng Việt ở mặt sau.
- Nhấn vào thẻ để lật sang mặt còn lại.

### 3.3. Hiệu ứng lật thẻ
- Sử dụng Animated API để tạo hiệu ứng chuyển động.
- Khi nhấn vào Flashcard, thẻ thực hiện hiệu ứng xoay.
- Hiển thị nội dung tương ứng ở mặt trước và mặt sau.

### 3.4. Điều khiển học tập
- Nút Quay lại: Trở về thẻ trước đó.
- Nút Tiếp theo: Chuyển sang thẻ tiếp theo.
- Nút Đã nhớ: Đánh dấu từ vựng đã ghi nhớ.
- Nút Cần ôn tập: Đánh dấu từ vựng cần học lại.

### 3.5. Theo dõi tiến độ
- Hiển thị số thẻ đã học trên tổng số thẻ.
- Có thanh tiến độ học tập.
- Cập nhật tiến độ khi chuyển qua các thẻ.

### 3.6. Hoàn thành bộ từ vựng
- Khi học hết bộ từ, hiển thị màn hình tổng kết.
- Hiển thị kết quả học tập.
- Tạo hiệu ứng hoàn thành để tăng tính tương tác.

## 4. Cấu trúc các Component

| Component | Chức năng |
|---|---|
| DeckCard | Hiển thị bộ từ vựng để lựa chọn |
| Flashcard | Hiển thị từ tiếng Anh và nghĩa tiếng Việt, xử lý hiệu ứng lật thẻ |
| ProgressBar | Hiển thị tiến độ học tập |
| StudyControls | Chứa các nút điều khiển học tập |
| ResultSummary | Hiển thị kết quả sau khi hoàn thành |

## 5. Các đoạn code tiêu biểu

### 5.1. Component DeckCard

Dùng để hiển thị thông tin bộ từ vựng và cho phép người dùng chọn bộ từ.

```javascript
<DeckCard
  deck={deck}
  onPress={() => selectDeck(deck)}
/>
```

### 5.2. Component Flashcard

Sử dụng Animated API để tạo hiệu ứng lật thẻ khi người dùng nhấn vào Flashcard.

```javascript
const flipAnim = useRef(
  new Animated.Value(0)
).current;

const flipCard = () => {
  Animated.timing(flipAnim, {
    toValue: 1,
    duration: 500,
    useNativeDriver: true,
  }).start();
};
```

### 5.3. Component ProgressBar

Hiển thị tiến độ học tập của người dùng.

```javascript
<ProgressBar
  current={currentIndex + 1}
  total={vocabulary.length}
/>
```

### 5.4. Component StudyControls

Cung cấp các nút điều khiển quá trình học.

```javascript
<StudyControls
  onPrevious={handlePrevious}
  onNext={handleNext}
  onRemember={handleRemember}
  onReview={handleReview}
/>
```

### 5.5. Component ResultSummary

Hiển thị kết quả sau khi người dùng hoàn thành bộ từ vựng.

```javascript
<ResultSummary
  remembered={rememberedCount}
  review={reviewCount}
/>
```

*Lưu ý: Các đoạn code trên minh họa cách sử dụng và kết nối component. Khi nộp bài, cần đối chiếu với tên biến và cách viết thực tế trong source code của dự án.*

## 6. Hình ảnh minh họa giao diện

### 6.1. Giao diện ctrang chủ

<img width="382" height="720" alt="image" src="https://github.com/user-attachments/assets/df603b0f-1f7c-403c-b6ec-4dc9b9d50744" />


### 6.2. Giao diện mặt trước và mặ sau của từ vựng

<img width="377" height="627" alt="image" src="https://github.com/user-attachments/assets/eedb8c17-098f-49cd-a0b4-00c48445c3c6" />

<img width="377" height="632" alt="image" src="https://github.com/user-attachments/assets/7dce755b-2656-4493-8a63-caff575685a8" />


### 6.3. Giao diện Cần ôn tập 

<img width="376" height="685" alt="image" src="https://github.com/user-attachments/assets/db8653c7-e64a-4694-8268-88405922780d" />


### 6.4. Giao diện tiến độ và đã nhớ

<img width="376" height="685" alt="image" src="https://github.com/user-attachments/assets/68c497c7-ed56-4832-88ea-fe81d6d78102" />


### 6.5. Giao diện hoàn thành bộ từ vựng

<img width="382" height="702" alt="image" src="https://github.com/user-attachments/assets/ddb3a073-5f70-45cc-8bea-35c171e230cc" />


## 7. Kết quả đạt được

Sau khi hoàn thành bài thực hành, ứng dụng FlashCardApp đáp ứng các yêu cầu:

- Xây dựng màn hình chọn bộ từ vựng.
- Hiển thị Flashcard gồm từ tiếng Anh và nghĩa tiếng Việt.
- Tạo hiệu ứng lật thẻ bằng Animated API.
- Có nút Tiếp theo và Quay lại.
- Hiển thị tiến độ học tập.
- Có nút Đã nhớ và Cần ôn tập.
- Hiển thị kết quả khi hoàn thành bộ từ vựng.

## 8. Kết luận

Thông qua bài thực hành, em đã vận dụng Animated API trong React Native để xây dựng hiệu ứng chuyển động cho Flashcard. Đồng thời, em hiểu rõ hơn cách chia ứng dụng thành các Component, quản lý trạng thái bằng React Hooks và xây dựng trải nghiệm học tập có tính tương tác.


