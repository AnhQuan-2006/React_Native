
import React, { useEffect, useRef } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  Animated,
  StyleSheet,
} from 'react-native';

export default function ResultSummary({
  total,
  remembered,
  review,
  onRestart,
  onHome,
}) {
  const scale = useRef(
    new Animated.Value(0)
  ).current;

  useEffect(() => {
    Animated.spring(scale, {
      toValue: 1,
      friction: 4,
      useNativeDriver: true,
    }).start();
  }, []);

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.result,
          {
            transform: [{ scale }],
          },
        ]}
      >
        <Text style={styles.icon}>🎉</Text>

        <Text style={styles.title}>
          Hoàn thành!
        </Text>

        <Text style={styles.subtitle}>
          Bạn đã học hết bộ từ vựng.
        </Text>

        <View style={styles.info}>
          <Text style={styles.item}>
            📚 Tổng số thẻ: {total}
          </Text>

          <Text style={styles.item}>
            ✅ Đã nhớ: {remembered}
          </Text>

          <Text style={styles.item}>
            🔄 Cần ôn tập: {review}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.restart}
          onPress={onRestart}
        >
          <Text style={styles.buttonText}>
            Học lại
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.home}
          onPress={onHome}
        >
          <Text style={styles.homeText}>
            Về trang chủ
          </Text>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#f3f7f4',
    justifyContent: 'center',
    padding: 20,
  },
  result: {
    backgroundColor: 'white',
    padding: 25,
    borderRadius: 20,
    alignItems: 'center',
  },
  icon: {
    fontSize: 75,
  },
  title: {
    fontSize: 28,
    fontWeight: 'bold',
    color: '#198754',
    marginTop: 10,
  },
  subtitle: {
    color: '#666666',
    marginVertical: 15,
  },
  info: {
    width: '100%',
    backgroundColor: '#e8f5e9',
    padding: 15,
    borderRadius: 12,
    marginVertical: 10,
  },
  item: {
    fontSize: 17,
    marginVertical: 7,
  },
  restart: {
    width: '100%',
    backgroundColor: '#198754',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  home: {
    padding: 15,
  },
  homeText: {
    color: '#198754',
    fontWeight: 'bold',
  },
});
