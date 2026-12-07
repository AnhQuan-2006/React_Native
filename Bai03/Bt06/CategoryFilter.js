
import React from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

const categories = [
  'Tất cả',
  'Cá nhân',
  'Học tập',
  'Công việc',
  'Quan trọng',
];

export default function CategoryFilter({
  selected,
  onSelect,
}) {
  return (
    <View style={styles.container}>
      {categories.map((item) => (
        <TouchableOpacity
          key={item}
          onPress={() => onSelect(item)}
          style={[
            styles.button,
            selected === item && styles.active,
          ]}
        >
          <Text
            style={[
              styles.text,
              selected === item && styles.activeText,
            ]}
          >
            {item}
          </Text>
        </TouchableOpacity>
      ))}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 15,
  },
  button: {
    paddingHorizontal: 13,
    paddingVertical: 9,
    backgroundColor: '#F3EDE0',
    borderRadius: 20,
  },
  active: {
    backgroundColor: '#E8A83E',
  },
  text: {
    color: '#766B5A',
    fontSize: 12,
  },
  activeText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
  },
});
