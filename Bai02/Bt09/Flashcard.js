
import React, { useState, useEffect, useRef } from 'react';
import {
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
} from 'react-native';

export default function Flashcard({ word }) {
  const animatedValue = useRef(
    new Animated.Value(0)
  ).current;

  const [flipped, setFlipped] = useState(false);

  useEffect(() => {
    animatedValue.setValue(0);
    setFlipped(false);
  }, [word.english]);

  const flipCard = () => {
    const toValue = flipped ? 0 : 1;

    Animated.timing(animatedValue, {
      toValue,
      duration: 500,
      useNativeDriver: true,
    }).start();

    setFlipped(!flipped);
  };

  const frontRotate = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['0deg', '180deg'],
  });

  const backRotate = animatedValue.interpolate({
    inputRange: [0, 1],
    outputRange: ['180deg', '360deg'],
  });

  return (
    <TouchableOpacity
      activeOpacity={1}
      onPress={flipCard}
      style={styles.container}
    >
      <Animated.View
        style={[
          styles.card,
          styles.front,
          {
            transform: [
              { perspective: 1000 },
              { rotateY: frontRotate },
            ],
          },
        ]}
      >
        <Text style={styles.label}>ENGLISH</Text>

        <Text style={styles.icon}>{word.icon}</Text>

        <Text style={styles.word}>
          {word.english}
        </Text>

        <Text style={styles.hint}>
          Nhấn vào thẻ để xem nghĩa
        </Text>
      </Animated.View>

      <Animated.View
        style={[
          styles.card,
          styles.back,
          {
            transform: [
              { perspective: 1000 },
              { rotateY: backRotate },
            ],
          },
        ]}
      >
        <Text style={styles.label}>TIẾNG VIỆT</Text>

        <Text style={styles.icon}>{word.icon}</Text>

        <Text style={styles.meaning}>
          {word.vietnamese}
        </Text>

        <Text style={styles.hint}>
          Nhấn vào thẻ để lật lại
        </Text>
      </Animated.View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  container: {
    height: 300,
    marginVertical: 25,
  },
  card: {
    position: 'absolute',
    width: '100%',
    height: '100%',
    borderRadius: 20,
    borderWidth: 2,
    alignItems: 'center',
    justifyContent: 'center',
    backfaceVisibility: 'hidden',
    padding: 20,
  },
  front: {
    backgroundColor: '#DDF2FF',
    borderColor: '#2696D6',
  },
  back: {
    backgroundColor: '#DDF5E5',
    borderColor: '#198754',
  },
  label: {
    fontSize: 16,
    color: '#16834A',
    fontWeight: 'bold',
  },
  icon: {
    fontSize: 75,
    marginVertical: 15,
  },
  word: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#174B70',
  },
  meaning: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#126B3A',
    textAlign: 'center',
  },
  hint: {
    color: '#555555',
    marginTop: 20,
  },
});
