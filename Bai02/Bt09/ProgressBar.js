
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function ProgressBar({ current, total }) {
  const progress = (current / total) * 100;

  return (
    <View style={styles.container}>
      <View style={styles.row}>
        <Text style={styles.title}>Tiến độ học</Text>

        <Text style={styles.number}>
          {current}/{total} thẻ
        </Text>
      </View>

      <View style={styles.background}>
        <View
          style={[
            styles.progress,
            { width: `${progress}%` },
          ]}
        />
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    marginTop: 20,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  title: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  number: {
    color: '#198754',
    fontWeight: 'bold',
  },
  background: {
    height: 10,
    backgroundColor: '#dddddd',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progress: {
    height: 10,
    backgroundColor: '#198754',
    borderRadius: 10,
  },
});
