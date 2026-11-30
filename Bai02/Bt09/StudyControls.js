
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function StudyControls({
  onPrevious,
  onNext,
  onRemember,
  onReview,
  isFirst,
  status,
}) {
  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <TouchableOpacity
          style={[styles.button, styles.review]}
          onPress={onReview}
        >
          <Text style={styles.buttonText}>
            🔄 Cần ôn tập
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={[styles.button, styles.remember]}
          onPress={onRemember}
        >
          <Text style={styles.buttonText}>
            ✓ Đã nhớ
          </Text>
        </TouchableOpacity>
      </View>

      {status !== null && (
        <Text style={styles.status}>
          {status === 'remember'
            ? '✓ Bạn đã đánh dấu từ này là đã nhớ'
            : '🔄 Bạn đã đánh dấu từ này cần ôn tập'}
        </Text>
      )}

      <View style={styles.row}>
        <TouchableOpacity
          style={[
            styles.navButton,
            isFirst && styles.disabled,
          ]}
          onPress={onPrevious}
          disabled={isFirst}
        >
          <Text style={styles.navText}>
            ← Quay lại
          </Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.navButton}
          onPress={onNext}
        >
          <Text style={styles.navText}>
            Tiếp theo →
          </Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  button: {
    flex: 1,
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  remember: {
    backgroundColor: '#198754',
  },
  review: {
    backgroundColor: '#e6a23c',
  },
  buttonText: {
    color: 'white',
    fontWeight: 'bold',
  },
  status: {
    textAlign: 'center',
    color: '#198754',
    marginBottom: 12,
  },
  navButton: {
    flex: 1,
    backgroundColor: '#e9ecef',
    padding: 14,
    borderRadius: 10,
    alignItems: 'center',
    marginHorizontal: 5,
  },
  navText: {
    fontWeight: 'bold',
    color: '#333333',
  },
  disabled: {
    opacity: 0.35,
  },
});
