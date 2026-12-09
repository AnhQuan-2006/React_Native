
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

export default function DestinationCard({
  item,
  onPress,
  isFavorite,
  onFavorite,
}) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.85}
    >
      {/* Hình ảnh địa điểm */}
      <View>
        <Image
          source={{ uri: item.image }}
          style={styles.image}
          resizeMode="cover"
        />

        {/* Nút yêu thích */}
        <TouchableOpacity
          style={styles.favoriteButton}
          onPress={(event) => {
            event.stopPropagation();
            onFavorite();
          }}
        >
          <Text style={styles.favoriteIcon}>
            {isFavorite ? '❤️' : '🤍'}
          </Text>
        </TouchableOpacity>

        {/* Danh mục */}
        <View style={styles.categoryBadge}>
          <Text style={styles.categoryText}>
            {item.category}
          </Text>
        </View>
      </View>

      {/* Thông tin địa điểm */}
      <View style={styles.info}>
        <Text style={styles.name}>{item.name}</Text>

        <Text style={styles.location}>
          📍 {item.location}
        </Text>

        <View style={styles.bottom}>
          <View style={styles.ratingContainer}>
            <Text style={styles.rating}>⭐ {item.rating}</Text>
            <Text style={styles.ratingLabel}>Đánh giá</Text>
          </View>

          <View style={styles.priceContainer}>
            <Text style={styles.priceLabel}>Giá tham khảo</Text>
            <Text style={styles.price}>{item.price}</Text>
          </View>
        </View>

        <View style={styles.detailButton}>
          <Text style={styles.detailText}>
            Xem chi tiết →
          </Text>
        </View>
      </View>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 16,
    overflow: 'hidden',
    marginBottom: 18,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.1,
    shadowRadius: 4,
  },

  image: {
    width: '100%',
    height: 175,
  },

  favoriteButton: {
    position: 'absolute',
    top: 12,
    right: 12,
    width: 40,
    height: 40,
    borderRadius: 22,
    backgroundColor: '#FFFFFF',
    justifyContent: 'center',
    alignItems: 'center',
  },

  favoriteIcon: {
    fontSize: 21,
  },

  categoryBadge: {
    position: 'absolute',
    bottom: 12,
    left: 12,
    backgroundColor: '#087E8B',
    paddingHorizontal: 13,
    paddingVertical: 6,
    borderRadius: 20,
  },

  categoryText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },

  info: {
    padding: 14,
  },

  name: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#183B3E',
  },

  location: {
    fontSize: 13,
    color: '#718184',
    marginTop: 7,
  },

  bottom: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 15,
  },

  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
  },

  rating: {
    color: '#E6A23C',
    fontWeight: 'bold',
    fontSize: 14,
  },

  ratingLabel: {
    color: '#999999',
    fontSize: 11,
    marginLeft: 5,
  },

  priceContainer: {
    alignItems: 'flex-end',
  },

  priceLabel: {
    color: '#999999',
    fontSize: 11,
  },

  price: {
    color: '#087E8B',
    fontSize: 15,
    fontWeight: 'bold',
    marginTop: 3,
  },

  detailButton: {
    marginTop: 13,
    paddingTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#EEEEEE',
  },

  detailText: {
    color: '#087E8B',
    fontSize: 13,
    fontWeight: 'bold',
    textAlign: 'right',
  },
});
