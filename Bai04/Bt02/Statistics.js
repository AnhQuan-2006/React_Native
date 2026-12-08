
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function Statistics({ notes }) {
  const categories = ['Học tập', 'Công việc', 'Cá nhân'];

  return (
    <View style={styles.container}>
      <Text style={styles.heading}>Thống kê ghi chú</Text>

      <Text style={styles.total}>
        Tổng số ghi chú: {notes.length}
      </Text>

      {categories.map(category => {
        const count = notes.filter(
          note => note.category === category
        ).length;

        return (
          <Text key={category} style={styles.item}>
            {category}: {count} ghi chú
          </Text>
        );
      })}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 12,
    borderWidth: 1,
    borderColor: '#dddddd',
    borderRadius: 8,
    marginBottom: 15
  },
  heading: {
    fontSize: 17,
    fontWeight: 'bold',
    marginBottom: 8
  },
  total: {
    fontWeight: 'bold',
    marginBottom: 5
  },
  item: {
    color: '#555555',
    marginTop: 3
  }
});
