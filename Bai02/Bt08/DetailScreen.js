
import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function DetailScreen({
  route,
  navigation,
  favorites = [],
  toggleFavorite,
}) {
  const item = route.params.item;

  const isFavorite = favorites.some(
    (fav) => fav.id === item.id
  );

  return (
    <ScrollView style={styles.container}>
      <Image
        source={{ uri: item.image }}
        style={styles.image}
      />

      <TouchableOpacity
        style={styles.back}
        onPress={() => navigation.goBack()}
      >
        <Text style={styles.backText}>‹ Quay lại</Text>
      </TouchableOpacity>

      <View style={styles.content}>
        <Text style={styles.name}>{item.name}</Text>
        <Text style={styles.location}>
          📍 {item.location}
        </Text>
        <Text style={styles.rating}>
          ⭐ Đánh giá: {item.rating}/5
        </Text>

        <Text style={styles.heading}>
          Giới thiệu địa điểm
        </Text>

        <Text style={styles.description}>
          {item.description}
        </Text>

        <View style={styles.priceBox}>
          <Text style={styles.priceLabel}>
            Chi phí tham khảo
          </Text>
          <Text style={styles.price}>
            {item.price}
          </Text>
        </View>

        <TouchableOpacity
          style={styles.button}
          onPress={() => toggleFavorite(item)}
        >
          <Text style={styles.buttonText}>
            {isFavorite
              ? '❤️ Bỏ khỏi yêu thích'
              : '🤍 Thêm vào yêu thích'}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F4F8F8',
  },
  image: {
    width: '100%',
    height: 260,
  },
  back: {
    position: 'absolute',
    top: 18,
    left: 16,
    backgroundColor: '#fff',
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
  },
  backText: {
    color: '#087E8B',
    fontWeight: 'bold',
    fontSize: 16,
  },
  content: {
    padding: 18,
  },
  name: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#183B3E',
  },
  location: {
    color: '#718184',
    marginTop: 8,
    fontSize: 16,
  },
  rating: {
    color: '#D99522',
    marginTop: 12,
  },
  heading: {
    fontSize: 19,
    fontWeight: 'bold',
    marginTop: 24,
    color: '#183B3E',
  },
  description: {
    color: '#53666A',
    lineHeight: 24,
    marginTop: 10,
    fontSize: 15,
  },
  priceBox: {
    backgroundColor: '#DDF2F0',
    borderRadius: 12,
    padding: 15,
    marginTop: 20,
  },
  priceLabel: {
    color: '#53666A',
  },
  price: {
    color: '#087E8B',
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 5,
  },
  button: {
    backgroundColor: '#087E8B',
    borderRadius: 12,
    padding: 15,
    marginTop: 22,
    alignItems: 'center',
  },
  buttonText: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 16,
  },
});
