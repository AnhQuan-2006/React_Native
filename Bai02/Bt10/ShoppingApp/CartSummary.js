
import React from 'react';
import { View, Text, TouchableOpacity } from 'react-native';

export default function CartSummary({ items, onCheckout }) {
  const totalQuantity = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <View style={{
      backgroundColor: 'white',
      padding: 20,
      borderRadius: 12,
      marginTop: 15,
    }}>
      <Text style={{ fontSize: 16 }}>
        Tổng số lượng: {totalQuantity} món
      </Text>

      <Text style={{
        fontSize: 20,
        fontWeight: 'bold',
        color: '#198754',
        marginTop: 12,
      }}>
        Tổng tiền: {totalPrice.toLocaleString('vi-VN')} đ
      </Text>

      <TouchableOpacity
        onPress={onCheckout}
        style={{
          backgroundColor: '#198754',
          padding: 15,
          borderRadius: 10,
          alignItems: 'center',
          marginTop: 20,
        }}
      >
        <Text style={{ color: 'white', fontWeight: 'bold' }}>
          TIẾN HÀNH THANH TOÁN
        </Text>
      </TouchableOpacity>
    </View>
  );
}
