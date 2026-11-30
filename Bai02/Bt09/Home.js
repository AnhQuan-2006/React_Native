
import React, { useState } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import DeckCard from './DeckCard';
import Flashcard from './Flashcard';
import ProgressBar from './ProgressBar';
import StudyControls from './StudyControls';
import ResultSummary from './ResultSummary';

// Dữ liệu các bộ từ vựng
const vocabulary = [
  {
    id: 'animals',
    title: 'Động vật',
    icon: '🦁',
    description: 'Học từ vựng về động vật',
    words: [
      { english: 'Lion', vietnamese: 'Sư tử', icon: '🦁' },
      { english: 'Cat', vietnamese: 'Con mèo', icon: '🐱' },
      { english: 'Dog', vietnamese: 'Con chó', icon: '🐶' },
      { english: 'Elephant', vietnamese: 'Con voi', icon: '🐘' },
      { english: 'Tiger', vietnamese: 'Con hổ', icon: '🐯' },
      { english: 'Monkey', vietnamese: 'Con khỉ', icon: '🐵' },
      { english: 'Rabbit', vietnamese: 'Con thỏ', icon: '🐰' },
      { english: 'Bird', vietnamese: 'Con chim', icon: '🐦' },
      { english: 'Fish', vietnamese: 'Con cá', icon: '🐟' },
      { english: 'Horse', vietnamese: 'Con ngựa', icon: '🐴' },
    ],
  },
  {
    id: 'fruits',
    title: 'Trái cây',
    icon: '🍎',
    description: 'Học từ vựng về trái cây',
    words: [
      { english: 'Apple', vietnamese: 'Quả táo', icon: '🍎' },
      { english: 'Banana', vietnamese: 'Quả chuối', icon: '🍌' },
      { english: 'Orange', vietnamese: 'Quả cam', icon: '🍊' },
      { english: 'Grape', vietnamese: 'Quả nho', icon: '🍇' },
      { english: 'Watermelon', vietnamese: 'Dưa hấu', icon: '🍉' },
      { english: 'Strawberry', vietnamese: 'Dâu tây', icon: '🍓' },
      { english: 'Mango', vietnamese: 'Quả xoài', icon: '🥭' },
      { english: 'Pineapple', vietnamese: 'Quả dứa', icon: '🍍' },
      { english: 'Cherry', vietnamese: 'Quả anh đào', icon: '🍒' },
      { english: 'Coconut', vietnamese: 'Quả dừa', icon: '🥥' },
    ],
  },
  {
    id: 'objects',
    title: 'Đồ vật',
    icon: '📚',
    description: 'Học từ vựng về đồ vật',
    words: [
      { english: 'Book', vietnamese: 'Quyển sách', icon: '📖' },
      { english: 'Pen', vietnamese: 'Cây bút', icon: '🖊️' },
      { english: 'Phone', vietnamese: 'Điện thoại', icon: '📱' },
      { english: 'Computer', vietnamese: 'Máy tính', icon: '💻' },
      { english: 'Table', vietnamese: 'Cái bàn', icon: '🪑' },
      { english: 'Clock', vietnamese: 'Đồng hồ', icon: '⏰' },
      { english: 'Bag', vietnamese: 'Cái túi', icon: '🎒' },
      { english: 'Car', vietnamese: 'Ô tô', icon: '🚗' },
      { english: 'Key', vietnamese: 'Chìa khóa', icon: '🔑' },
      { english: 'Lamp', vietnamese: 'Đèn', icon: '💡' },
    ],
  },
];

export default function Home() {
  const [selectedDeck, setSelectedDeck] = useState(null);
  const [index, setIndex] = useState(0);
  const [remembered, setRemembered] = useState([]);
  const [review, setReview] = useState([]);
  const [completed, setCompleted] = useState(false);

  // Chọn bộ từ vựng
  const selectDeck = (deck) => {
    setSelectedDeck(deck);
    setIndex(0);
    setRemembered([]);
    setReview([]);
    setCompleted(false);
  };

  // Đánh dấu từ đã nhớ hoặc cần ôn tập
  const markWord = (type) => {
    const word = selectedDeck.words[index].english;

    if (type === 'remember') {
      setRemembered((old) =>
        old.includes(word) ? old : [...old, word]
      );

      setReview((old) =>
        old.filter((item) => item !== word)
      );
    } else {
      setReview((old) =>
        old.includes(word) ? old : [...old, word]
      );

      setRemembered((old) =>
        old.filter((item) => item !== word)
      );
    }
  };

  // Chuyển sang từ tiếp theo
  const nextWord = () => {
    if (index < selectedDeck.words.length - 1) {
      setIndex(index + 1);
    } else {
      setCompleted(true);
    }
  };

  // Quay lại từ trước
  const previousWord = () => {
    if (index > 0) {
      setIndex(index - 1);
    }
  };

  // Học lại từ đầu
  const restart = () => {
    setIndex(0);
    setRemembered([]);
    setReview([]);
    setCompleted(false);
  };

  // Quay về màn hình chọn bộ từ
  const goHome = () => {
    setSelectedDeck(null);
    setIndex(0);
    setRemembered([]);
    setReview([]);
    setCompleted(false);
  };

  // Màn hình chọn bộ từ
  if (selectedDeck === null) {
    return (
      <ScrollView style={styles.container}>
        <View style={styles.header}>
          <Text style={styles.headerIcon}>📚</Text>

          <Text style={styles.headerTitle}>
            HỌC TỪ VỰNG
          </Text>

          <Text style={styles.headerText}>
            Học tiếng Anh dễ dàng với Flashcard
          </Text>
        </View>

        <Text style={styles.heading}>
          Chọn bộ từ vựng
        </Text>

        {vocabulary.map((deck) => (
          <DeckCard
            key={deck.id}
            deck={deck}
            onPress={() => selectDeck(deck)}
          />
        ))}
      </ScrollView>
    );
  }

  // Màn hình kết quả
  if (completed) {
    return (
      <ResultSummary
        total={selectedDeck.words.length}
        remembered={remembered.length}
        review={review.length}
        onRestart={restart}
        onHome={goHome}
      />
    );
  }

  const currentWord = selectedDeck.words[index];

  // Màn hình học từ vựng
  return (
    <ScrollView
      style={styles.container}
      contentContainerStyle={styles.studyContent}
    >
      <TouchableOpacity onPress={goHome}>
        <Text style={styles.back}>
          ← Chọn bộ từ vựng
        </Text>
      </TouchableOpacity>

      <Text style={styles.studyTitle}>
        {selectedDeck.icon} {selectedDeck.title}
      </Text>

      <ProgressBar
        current={index + 1}
        total={selectedDeck.words.length}
      />

      <Flashcard
        key={currentWord.english}
        word={currentWord}
      />

      <StudyControls
        onPrevious={previousWord}
        onNext={nextWord}
        onRemember={() => markWord('remember')}
        onReview={() => markWord('review')}
        isFirst={index === 0}
        status={
          remembered.includes(currentWord.english)
            ? 'remember'
            : review.includes(currentWord.english)
            ? 'review'
            : null
        }
      />

      <Text style={styles.note}>
        Nhấn vào thẻ để xem nghĩa tiếng Việt.
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f7f4',
    padding: 18,
  },
  header: {
  alignItems: 'center',
  paddingVertical: 30,
  backgroundColor: '#C8F7D2',
  borderRadius: 18,
  marginTop: 10,
  marginBottom: 20,
},
  headerIcon: {
    fontSize: 60,
  },
  headerTitle: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#198754',
    marginTop: 10,
  },
  headerText: {
    color: '#666666',
    marginTop: 8,
  },
  heading: {
    fontSize: 20,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  studyContent: {
    paddingBottom: 30,
  },
  back: {
    color: '#198754',
    fontSize: 16,
    fontWeight: 'bold',
    marginTop: 10,
  },
  studyTitle: {
    fontSize: 23,
    fontWeight: 'bold',
    textAlign: 'center',
    marginTop: 20,
  },
  note: {
    textAlign: 'center',
    color: '#777777',
    marginTop: 15,
  },
});
