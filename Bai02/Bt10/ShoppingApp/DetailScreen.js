import React from 'react';
import { Alert } from 'react-native';
import { useDispatch } from 'react-redux';

import ProductDetail from '../components/ProductDetail';
import { addToCart } from '../redux/cartSlice';

export default function DetailScreen({ route }) {
  const dispatch = useDispatch();

  const product = route.params?.product;

  const handleAddToCart = (item) => {
    if (!item) {
      Alert.alert('Thông báo', 'Không tìm thấy món ăn!');
      return;
    }

    dispatch(addToCart(item));

    Alert.alert(
      'Thành công',
      'Đã thêm ' + item.name + ' vào giỏ hàng!'
    );
  };

  return (
    <ProductDetail
      product={product}
      onAddToCart={handleAddToCart}
    />
  );
}