
import React from 'react';
import {
  View,
  Text,
  Image,
  StyleSheet,
} from 'react-native';

export default function ProductCard({ product }) {
  return (
    <View style={styles.card}>
      <View style={styles.imageContainer}>
        <Image
          source={{ uri: product.image }}
          style={styles.image}
          resizeMode="contain"
        />
      </View>

      <Text style={styles.name}>
        {product.name}
      </Text>

      <Text style={styles.description}>
        {product.description}
      </Text>

      <Text style={styles.price}>
        {product.price}
      </Text>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 10,
    margin: 6,
    alignItems: 'center',
    flex: 1,
    elevation: 3,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },

  imageContainer: {
    width: '100%',
    height: 130,
    backgroundColor: '#F8FAFC',
    borderRadius: 8,
    overflow: 'hidden',
    justifyContent: 'center',
    alignItems: 'center',
  },

  image: {
    width: '100%',
    height: '100%',
  },

  name: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#1F2937',
    textAlign: 'center',
    marginTop: 8,
  },

  description: {
    fontSize: 12,
    color: '#6B7280',
    textAlign: 'center',
    marginTop: 6,
  },

  price: {
    fontSize: 15,
    fontWeight: 'bold',
    color: '#E67E22',
    marginTop: 10,
  },
});
