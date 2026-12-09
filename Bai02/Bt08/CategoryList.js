
import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';

const categories = ['Tất cả', 'Biển', 'Núi', 'Văn hóa'];

export default function CategoryList({ selected, onSelect }) {
  return (
    <View style={styles.container}>
      {categories.map((category) => (
        <TouchableOpacity
          key={category}
          onPress={() => onSelect(category)}
          style={[
            styles.item,
            selected === category && styles.active,
          ]}
        >
          <Text
            style={[
              styles.text,
              selected === category && styles.activeText,
            ]}
          >
            {category}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginVertical: 15,
  },
  item: {
    paddingVertical: 9,
    paddingHorizontal: 13,
    borderRadius: 20,
    backgroundColor: '#EAF2F2',
  },
  active: { backgroundColor: '#087E8B' },
  text: { color: '#466366', fontWeight: '600' },
  activeText: { color: '#fff' },
});
