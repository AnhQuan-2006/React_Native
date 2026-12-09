
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function FavoriteCard({
  item,
  onPress,
  onRemove,
}) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <Image
        source={{ uri: item.image }}
        style={styles.image}
      />

      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.location}>
          📍 {item.location}
        </Text>
        <Text style={styles.rating}>
          ⭐ {item.rating}/5
        </Text>
        <Text style={styles.price}>
          {item.price}
        </Text>
      </View>

      <TouchableOpacity
        style={styles.removeButton}
        onPress={onRemove}
      >
        <Text style={styles.removeText}>❤️</Text>
      </TouchableOpacity>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    flexDirection: 'row',
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    marginBottom: 15,
    padding: 10,
    elevation: 3,
    alignItems: 'center',
  },
  image: {
    width: 105,
    height: 115,
    borderRadius: 10,
  },
  info: {
    flex: 1,
    marginLeft: 12,
  },
  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#183B3E',
  },
  location: {
    fontSize: 12,
    color: '#718184',
    marginTop: 6,
  },
  rating: {
    color: '#D99522',
    marginTop: 6,
  },
  price: {
    color: '#087E8B',
    fontWeight: 'bold',
    marginTop: 6,
  },
  removeButton: {
    padding: 8,
  },
  removeText: {
    fontSize: 20,
  },
});
