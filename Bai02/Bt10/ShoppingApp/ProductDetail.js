import React from 'react';
import {
  View,
  Text,
  Image,
  ScrollView,
  TouchableOpacity,
} from 'react-native';

export default function ProductDetail({ product, onAddToCart }) {
  if (!product) {
    return (
      <View style={{ padding: 20 }}>
        <Text>Không tìm thấy món ăn!</Text>
      </View>
    );
  }

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: '#F2F6F3' }}
      contentContainerStyle={{ paddingBottom: 30 }}
    >
      <Image
        source={{ uri: product.image }}
        style={{
          width: '100%',
          height: 250,
          resizeMode: 'cover',
        }}
      />

      <View style={{ padding: 15 }}>
        <Text style={{
          fontSize: 25,
          fontWeight: 'bold',
          color: '#222',
        }}>
          {product.name}
        </Text>

        <Text style={{
          fontSize: 22,
          fontWeight: 'bold',
          color: '#198754',
          marginTop: 10,
        }}>
          {product.price.toLocaleString('vi-VN')} đ
        </Text>

        <View style={{
          backgroundColor: '#EAF5EE',
          padding: 18,
          borderRadius: 14,
          marginTop: 20,
          borderLeftWidth: 4,
          borderLeftColor: '#198754',
        }}>
          <Text style={{
            fontSize: 19,
            fontWeight: 'bold',
            color: '#198754',
          }}>
            Giới thiệu món ăn
          </Text>

          <Text style={{
            fontSize: 16,
            lineHeight: 25,
            color: '#333',
            marginTop: 10,
          }}>
            {product.description || 'Chưa có thông tin giới thiệu món ăn.'}
          </Text>
        </View>

        <View style={{
          backgroundColor: '#FFF5E8',
          padding: 18,
          borderRadius: 14,
          marginTop: 15,
          borderLeftWidth: 4,
          borderLeftColor: '#E5A044',
        }}>
          <Text style={{
            fontSize: 19,
            fontWeight: 'bold',
            color: '#B7791F',
          }}>
            Nguyên liệu
          </Text>

          <Text style={{
            fontSize: 16,
            lineHeight: 25,
            color: '#333',
            marginTop: 10,
          }}>
            {product.ingredients || 'Chưa có thông tin nguyên liệu.'}
          </Text>
        </View>

        <View style={{
          backgroundColor: '#EEF0FA',
          padding: 18,
          borderRadius: 14,
          marginTop: 15,
          borderLeftWidth: 4,
          borderLeftColor: '#7584C5',
        }}>
          <Text style={{
            fontSize: 19,
            fontWeight: 'bold',
            color: '#5869A8',
          }}>
            Hương vị đặc trưng
          </Text>

          <Text style={{
            fontSize: 16,
            lineHeight: 25,
            color: '#333',
            marginTop: 10,
          }}>
            {product.taste || 'Chưa có thông tin hương vị.'}
          </Text>
        </View>

        <TouchableOpacity
          onPress={() => onAddToCart(product)}
          activeOpacity={0.7}
          style={{
            backgroundColor: '#198754',
            padding: 16,
            borderRadius: 10,
            alignItems: 'center',
            marginTop: 20,
          }}
        >
          <Text style={{
            color: 'white',
            fontSize: 17,
            fontWeight: 'bold',
          }}>
            THÊM VÀO GIỎ HÀNG
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}