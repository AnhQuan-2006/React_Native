
import React from 'react';
import { TouchableOpacity, Text, View } from 'react-native';
import { useSelector } from 'react-redux';

export default function CartBadge({ onPress }) {
  const items = useSelector(state => state.cart.items);

  const totalQuantity = items.reduce(
    (total, item) => total + item.quantity,
    0
  );

  return (
    <TouchableOpacity
      onPress={onPress}
      style={{
        padding: 10,
        flexDirection: 'row',
        alignItems: 'center',
      }}
    >
      <Text style={{ fontSize: 26 }}>🛒</Text>

      <View
        style={{
          backgroundColor: 'red',
          borderRadius: 20,
          minWidth: 20,
          alignItems: 'center',
          marginLeft: -8,
          marginTop: -20,
        }}
      >
        <Text style={{ color: 'white', paddingHorizontal: 5 }}>
          {totalQuantity}
        </Text>
      </View>
    </TouchableOpacity>
  );
}
