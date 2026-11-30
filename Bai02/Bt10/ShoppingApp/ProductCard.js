
import React from 'react';
import {
  View,
  Text,
  Image,
  TouchableOpacity,
} from 'react-native';

export default function ProductCard({ product, onPress }) {
  return (
    <View style={{
      width: '47%',
      backgroundColor: 'white',
      borderRadius: 12,
      marginBottom: 20,
      overflow: 'hidden',
      elevation: 2,
    }}>

      <Image
        source={{ uri: product.image }}
        style={{
          width: '100%',
          height: 140,
          resizeMode: 'cover',
        }}
      />

      <View style={{ padding: 10 }}>

        <Text
          numberOfLines={1}
          style={{
            fontSize: 16,
            fontWeight: 'bold',
            color: '#222',
          }}
        >
          {product.name}
        </Text>

        <Text style={{
          fontSize: 15,
          fontWeight: 'bold',
          color: '#198754',
          marginTop: 8,
          marginBottom: 10,
        }}>
          {product.price.toLocaleString('vi-VN')} đ
        </Text>

        <TouchableOpacity
          onPress={onPress}
          activeOpacity={0.8}
          style={{
            backgroundColor: '#198754',
            padding: 10,
            borderRadius: 8,
            alignItems: 'center',
          }}
        >
          <Text style={{
            color: 'white',
            fontWeight: 'bold',
          }}>
            Xem chi tiết
          </Text>
        </TouchableOpacity>

      </View>
    </View>
  );
}
