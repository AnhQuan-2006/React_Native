
import React from 'react';
import { View, Text, ScrollView } from 'react-native';
import { useSelector, useDispatch } from 'react-redux';

import CartItem from '../components/CartItem';
import CartSummary from '../components/CartSummary';

import {
  increaseQuantity,
  decreaseQuantity,
  removeFromCart,
} from '../redux/cartSlice';

export default function CartScreen({ navigation }) {
  // Lấy danh sách món ăn từ Redux
  const items = useSelector(state => state.cart.items);

  // Sử dụng dispatch để cập nhật giỏ hàng
  const dispatch = useDispatch();

  return (
    <ScrollView
      style={{
        flex: 1,
        backgroundColor: '#f2f6f3',
      }}
      contentContainerStyle={{
        padding: 15,
      }}
    >
      <Text
        style={{
          fontSize: 23,
          fontWeight: 'bold',
          marginBottom: 15,
        }}
      >
        🛒 GIỎ HÀNG CỦA BẠN
      </Text>

      {items.length === 0 ? (
        <View
          style={{
            alignItems: 'center',
            padding: 40,
          }}
        >
          <Text style={{ fontSize: 60 }}>
            🛒
          </Text>

          <Text style={{ marginTop: 15, fontSize: 17 }}>
            Giỏ hàng đang trống!
          </Text>

          <Text
            style={{
              marginTop: 10,
              color: '#198754',
            }}
          >
            Hãy chọn món ăn yêu thích nhé.
          </Text>
        </View>
      ) : (
        <>
          {items.map(item => (
            <CartItem
              key={item.id}
              item={item}
              onIncrease={() =>
                dispatch(increaseQuantity(item.id))
              }
              onDecrease={() =>
                dispatch(decreaseQuantity(item.id))
              }
              onRemove={() =>
                dispatch(removeFromCart(item.id))
              }
            />
          ))}

          <CartSummary
            items={items}
            onCheckout={() =>
              navigation.navigate('Checkout')
            }
          />
        </>
      )}
    </ScrollView>
  );
}
