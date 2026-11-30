
import React, { useState } from 'react';
import {
  View,
  Text,
  TouchableOpacity,
} from 'react-native';

import { useSelector, useDispatch } from 'react-redux';
import { clearCart } from '../redux/cartSlice';

export default function CheckoutScreen({ navigation }) {
  const dispatch = useDispatch();

  const items = useSelector(state => state.cart.items);

  const [isSuccess, setIsSuccess] = useState(false);

  const totalItems = items.length;

  const totalPrice = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const handleCheckout = () => {
    if (items.length === 0) {
      return;
    }

    dispatch(clearCart());
    setIsSuccess(true);
  };

  // Màn hình đặt hàng thành công
  if (isSuccess) {
    return (
      <View style={{
        flex: 1,
        backgroundColor: '#F1F6F3',
        justifyContent: 'center',
        alignItems: 'center',
        padding: 20,
      }}>
        <Text style={{ fontSize: 85 }}>
          ✅
        </Text>

        <Text style={{
          fontSize: 25,
          fontWeight: 'bold',
          color: '#198754',
          marginTop: 20,
          textAlign: 'center',
        }}>
          ĐẶT HÀNG THÀNH CÔNG!
        </Text>

        <Text style={{
          fontSize: 17,
          color: '#333',
          marginTop: 20,
          textAlign: 'center',
        }}>
          Cảm ơn bạn đã đặt hàng.
        </Text>

        <Text style={{
          fontSize: 16,
          color: '#333',
          marginTop: 10,
          textAlign: 'center',
        }}>
          Đơn hàng của bạn đã được ghi nhận!
        </Text>

        <TouchableOpacity
          onPress={() => navigation.popToTop()}
          style={{
            backgroundColor: '#198754',
            width: '100%',
            padding: 17,
            borderRadius: 10,
            alignItems: 'center',
            marginTop: 30,
          }}
        >
          <Text style={{
            color: 'white',
            fontSize: 16,
            fontWeight: 'bold',
          }}>
            VỀ TRANG CHỦ
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

  // Màn hình xác nhận đặt hàng
  return (
    <View style={{
      flex: 1,
      backgroundColor: '#F1F6F3',
      justifyContent: 'center',
      alignItems: 'center',
      padding: 20,
    }}>
      <Text style={{ fontSize: 80 }}>
        🛍️
      </Text>

      <Text style={{
        fontSize: 25,
        fontWeight: 'bold',
        color: '#198754',
        marginTop: 15,
        marginBottom: 20,
        textAlign: 'center',
      }}>
        XÁC NHẬN ĐẶT HÀNG
      </Text>

      <Text style={{
        fontSize: 18,
        color: '#000',
        marginBottom: 18,
      }}>
        Số loại món ăn: {totalItems}
      </Text>

      <Text style={{
        fontSize: 22,
        fontWeight: 'bold',
        color: '#198754',
        marginBottom: 30,
      }}>
        Tổng tiền: {totalPrice.toLocaleString('vi-VN')} đ
      </Text>

      <TouchableOpacity
        onPress={handleCheckout}
        activeOpacity={0.8}
        style={{
          backgroundColor: '#198754',
          width: '100%',
          padding: 18,
          borderRadius: 10,
          alignItems: 'center',
        }}
      >
        <Text style={{
          color: 'white',
          fontSize: 16,
          fontWeight: 'bold',
        }}>
          XÁC NHẬN ĐẶT HÀNG
        </Text>
      </TouchableOpacity>
    </View>
  );
}
